-- Add Punjab (PB) to a database in ONE transaction. INSERT ONLY: no UPDATE or DELETE on real tables.
-- Aborts if any PB row already exists, if an input is incomplete, or if any row of another state changed.
-- Dry run (default, ends in ROLLBACK):  psql "$URL" -X -f data-scraper/db/load_pb.sql
-- Apply (only the literal value 1):     psql "$URL" -X -v apply=1 -f data-scraper/db/load_pb.sql
-- Inputs: data-scraper/output/PB/db/load_*.csv. Like the other scraper output they are NOT in git; without them the script stops before loading.
-- Run from the repo root; PostgreSQL 15+. Undo: delete rows with state_code = 'PB' from the five tables.
\set ON_ERROR_STOP on
\if :{?apply}
\else
  \set apply 0
\endif
SELECT :'apply' = '1' AS do_apply \gset
BEGIN;
SET LOCAL lock_timeout = '15s';
LOCK TABLE zones, districts, assemblies, election_history, alliances, alliances_parties IN SHARE ROW EXCLUSIVE MODE; -- reads continue

CREATE TEMP TABLE n_zones (zone_id text, zone_name text, slug text, description text, district_count numeric, assembly_count numeric) ON COMMIT DROP;
CREATE TEMP TABLE n_districts (district_id text, district_name text, zone_id text, zone_name text, slug text, description text, meta_description text, known_businesses jsonb) ON COMMIT DROP;
CREATE TEMP TABLE n_assemblies (assembly_id text, name text, district_name text, district_id text, zone_id text, zone_name text, slug text, no_of_booths numeric, elected_mla jsonb, voters jsonb, last_election_voters jsonb, description text, meta_description text, known_businesses jsonb) ON COMMIT DROP;
CREATE TEMP TABLE n_history (assembly_id text, assembly_name text, assembly_no numeric, election_year numeric, total_voters numeric, votes_polled numeric, candidate_name text, candidate_party text, candidate_votes numeric) ON COMMIT DROP;
CREATE TEMP TABLE n_alliances (election_year numeric, alliance_name text, color text, parties text) ON COMMIT DROP;
\copy n_zones from 'data-scraper/output/PB/db/load_zones.csv' with (format csv, header match)
\copy n_districts from 'data-scraper/output/PB/db/load_districts.csv' with (format csv, header match)
\copy n_assemblies from 'data-scraper/output/PB/db/load_assemblies.csv' with (format csv, header match)
\copy n_history from 'data-scraper/output/PB/db/load_history.csv' with (format csv, header match)
\copy n_alliances from 'data-scraper/output/PB/db/load_alliances.csv' with (format csv, header match)

CREATE TEMP VIEW other_states AS
SELECT 'zones' AS part, count(*) AS n, md5(coalesce(string_agg(md5(t::text), '' ORDER BY id), '')) AS digest FROM zones t WHERE state_code IS DISTINCT FROM 'PB'
UNION ALL SELECT 'districts', count(*), md5(coalesce(string_agg(md5(t::text), '' ORDER BY id), '')) FROM districts t WHERE state_code IS DISTINCT FROM 'PB'
UNION ALL SELECT 'assemblies', count(*), md5(coalesce(string_agg(md5(t::text), '' ORDER BY id), '')) FROM assemblies t WHERE state_code IS DISTINCT FROM 'PB'
UNION ALL SELECT 'election_history', count(*), md5(coalesce(string_agg(md5(t::text), '' ORDER BY id), '')) FROM election_history t WHERE state_code IS DISTINCT FROM 'PB'
UNION ALL SELECT 'alliances', count(*), md5(coalesce(string_agg(md5(t::text), '' ORDER BY id), '')) FROM alliances t WHERE state_code IS DISTINCT FROM 'PB'
UNION ALL SELECT 'alliances_parties', count(*), md5(coalesce(string_agg(md5(t::text), '' ORDER BY t.id), '')) FROM alliances_parties t JOIN alliances a ON a.id = t._parent_id WHERE a.state_code IS DISTINCT FROM 'PB';
CREATE TEMP TABLE before_load ON COMMIT DROP AS SELECT * FROM other_states;

DO $$
DECLARE y int;
BEGIN
  IF EXISTS (SELECT 1 FROM zones WHERE state_code = 'PB') OR EXISTS (SELECT 1 FROM districts WHERE state_code = 'PB') OR EXISTS (SELECT 1 FROM assemblies WHERE state_code = 'PB')
     OR EXISTS (SELECT 1 FROM election_history WHERE state_code = 'PB') OR EXISTS (SELECT 1 FROM alliances WHERE state_code = 'PB') THEN RAISE EXCEPTION 'PB rows already present: nothing loaded'; END IF;
  IF (SELECT count(*) FROM n_zones) <> 3 OR (SELECT count(*) FROM n_districts) <> 23 OR (SELECT count(*) FROM n_assemblies) <> 117
     OR (SELECT count(*) FROM n_history) <> 5729 OR (SELECT count(*) FROM n_alliances) <> 9 THEN RAISE EXCEPTION 'unexpected input size'; END IF;
  IF (SELECT sum(no_of_booths) FROM n_assemblies) <> 24740 THEN RAISE EXCEPTION 'polling stations do not add up to the ECI total'; END IF;
  IF EXISTS (SELECT 1 FROM n_assemblies a LEFT JOIN n_districts d USING (district_id) WHERE d.district_name IS DISTINCT FROM a.district_name OR d.zone_id IS DISTINCT FROM a.zone_id) THEN RAISE EXCEPTION 'a seat does not match its district'; END IF;
  IF EXISTS (SELECT 1 FROM n_districts n JOIN districts d ON d.district_name = n.district_name) THEN RAISE EXCEPTION 'a district name exists in another state'; END IF;
  FOREACH y IN ARRAY ARRAY[2002, 2007, 2012, 2017, 2022] LOOP
    IF EXISTS (SELECT 1 FROM n_assemblies a WHERE NOT EXISTS (SELECT 1 FROM n_history h WHERE h.election_year = y AND h.assembly_id =
        CASE WHEN y >= 2012 THEN a.assembly_id ELSE replace(a.assembly_id, 'pb-ac', 'pb-' || y || '-ac') END)) THEN RAISE EXCEPTION '% does not cover all 117 seats', y; END IF;
  END LOOP;
END $$;

INSERT INTO zones (state_code, zone_id, zone_name, slug, description, district_count, assembly_count) SELECT 'PB', * FROM n_zones ORDER BY zone_id;
INSERT INTO districts (state_code, district_id, district_name, zone_id, zone_name, slug, description, meta_description, known_businesses) SELECT 'PB', * FROM n_districts ORDER BY district_id;
INSERT INTO assemblies (state_code, assembly_id, name, district_name, district_id, zone_id, zone_name, slug, no_of_booths, elected_mla, voters, last_election_voters, description, meta_description, known_businesses)
  SELECT 'PB', * FROM n_assemblies ORDER BY assembly_id;
INSERT INTO election_history (state_code, assembly_id, assembly_name, assembly_no, election_year, total_voters, votes_polled, candidate_name, candidate_party, candidate_votes)
  SELECT 'PB', * FROM n_history ORDER BY election_year, assembly_no, candidate_votes DESC;
WITH a AS (INSERT INTO alliances (state_code, election_year, alliance_name, color) SELECT 'PB', election_year, alliance_name, color FROM n_alliances ORDER BY 2, 3 RETURNING id, election_year, alliance_name)
INSERT INTO alliances_parties (_order, _parent_id, id, party_name)
  SELECT p.ord, a.id, substr(md5(gen_random_uuid()::text), 1, 24), p.party FROM a JOIN n_alliances n USING (election_year, alliance_name), unnest(string_to_array(n.parties, '|')) WITH ORDINALITY AS p(party, ord);

DO $$
DECLARE broken text;
BEGIN
  SELECT string_agg(b.part, ', ') INTO broken FROM before_load b JOIN other_states x USING (part) WHERE (b.n, b.digest) IS DISTINCT FROM (x.n, x.digest);
  IF broken IS NOT NULL THEN RAISE EXCEPTION 'rows of other states changed: %', broken; END IF;
  IF EXISTS ((SELECT assembly_id, assembly_name, assembly_no, election_year, total_voters, votes_polled, candidate_name, candidate_party, candidate_votes FROM election_history WHERE state_code = 'PB' EXCEPT ALL SELECT * FROM n_history)
     UNION ALL (SELECT * FROM n_history EXCEPT ALL SELECT assembly_id, assembly_name, assembly_no, election_year, total_voters, votes_polled, candidate_name, candidate_party, candidate_votes FROM election_history WHERE state_code = 'PB'))
    THEN RAISE EXCEPTION 'loaded history differs from the input'; END IF;
END $$;

\echo -- loaded
SELECT election_year, count(*) AS rows, count(DISTINCT assembly_id) AS seats, sum(candidate_votes) AS votes FROM election_history WHERE state_code = 'PB' GROUP BY 1 ORDER BY 1 DESC;
SELECT (SELECT count(*) FROM zones WHERE state_code='PB') zones, (SELECT count(*) FROM districts WHERE state_code='PB') districts, (SELECT count(*) FROM assemblies WHERE state_code='PB') assemblies, (SELECT count(*) FROM alliances WHERE state_code='PB') alliances;
SELECT 'other states unchanged' AS check, string_agg(part || '=' || n, ', ') FROM before_load;
DROP VIEW other_states;
\if :do_apply
  COMMIT;
  \echo APPLIED
\else
  ROLLBACK;
  \echo DRY RUN - rolled back, nothing changed
\endif
