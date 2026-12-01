-- Bring the UP rows of a database in line with the checked ECI data, in ONE transaction.
--
-- Changes: election_history for UP 2022/2017/2012/2007/2002 (replaced), UP rows with an
-- impossible election_year (removed), and name / voters / last_election_voters of UP assemblies.
-- Leaves alone: other states, UP years before 2002, districts, zones, alliances, ids and slugs.
--
-- Input: data-scraper/output/UP/db/*.csv, exported from the verified local test database.
-- Dry run (default, ends in ROLLBACK):   psql "$URL" -X -f data-scraper/db/sync_up.sql
-- Apply (only the literal value 1):      psql "$URL" -X -v apply=1 -f data-scraper/db/sync_up.sql
-- The CSV header lines must name the staging columns in order (checked with HEADER MATCH,
-- PostgreSQL 15 or later). Export with:
--   history:    assembly_id, assembly_name, assembly_no, election_year, total_voters, votes_polled,
--               candidate_name, candidate_party, candidate_votes
--   assemblies: assembly_id, name, voters, last_election_voters
-- Back up the tables first. Run from the repo root.
\set ON_ERROR_STOP on
\if :{?apply}
\else
  \set apply 0
\endif
SELECT :'apply' = '1' AS do_apply \gset
BEGIN;
SET LOCAL lock_timeout = '15s';
LOCK TABLE election_history, assemblies IN SHARE ROW EXCLUSIVE MODE;  -- reads continue

CREATE TEMP TABLE new_history (
  assembly_id text, assembly_name text, assembly_no numeric, election_year numeric, total_voters numeric,
  votes_polled numeric, candidate_name text, candidate_party text, candidate_votes numeric) ON COMMIT DROP;
CREATE TEMP TABLE new_assemblies (
  assembly_id text PRIMARY KEY, name text, voters jsonb, last_election_voters jsonb) ON COMMIT DROP;
\copy new_history from 'data-scraper/output/UP/db/election_history.csv' with (format csv, header match)
\copy new_assemblies from 'data-scraper/output/UP/db/assemblies.csv' with (format csv, header match)

-- everything that must stay exactly as it is
CREATE TEMP TABLE untouched_before ON COMMIT DROP AS
SELECT 'history' AS part, count(*) AS n, md5(coalesce(string_agg(h::text, '|' ORDER BY id), '')) AS digest
  FROM election_history h
 WHERE NOT (state_code = 'UP' AND (election_year IN (2022, 2017, 2012, 2007, 2002) OR election_year NOT BETWEEN 1900 AND 2100))
UNION ALL
SELECT 'other_assemblies', count(*), md5(coalesce(string_agg(a::text, '|' ORDER BY id), '')) FROM assemblies a WHERE state_code <> 'UP'
UNION ALL
SELECT 'up_assembly_links', count(*), md5(string_agg(concat_ws(',', id, assembly_id, slug, district_id, district_name, zone_id, zone_name, no_of_booths), '|' ORDER BY id))
  FROM assemblies WHERE state_code = 'UP';

DO $$
BEGIN
  IF (SELECT count(*) FROM new_history) <> 28550 THEN RAISE EXCEPTION 'unexpected input size for history'; END IF;
  IF (SELECT count(*) FROM new_assemblies) <> 403 THEN RAISE EXCEPTION 'unexpected input size for assemblies'; END IF;
  IF (SELECT count(*) FROM new_assemblies n JOIN assemblies a ON a.assembly_id = n.assembly_id AND a.state_code = 'UP') <> 403
    THEN RAISE EXCEPTION 'target does not have the same 403 UP assembly ids'; END IF;
  -- every replaced year must cover every seat (2002 and 2007 use year-scoped ids)
  IF EXISTS (
    SELECT 1 FROM unnest(ARRAY[2022, 2017, 2012, 2007, 2002]) AS y(year)
     CROSS JOIN new_assemblies a
     WHERE NOT EXISTS (
       SELECT 1 FROM new_history h WHERE h.election_year = y.year AND h.assembly_id =
         CASE WHEN y.year >= 2012 THEN a.assembly_id ELSE replace(a.assembly_id, 'up-ac', 'up-' || y.year || '-ac') END))
    THEN RAISE EXCEPTION 'a year in the input does not cover all 403 seats'; END IF;
END $$;

\echo -- rows being removed
SELECT election_year, count(*) FROM election_history
 WHERE state_code = 'UP' AND (election_year IN (2022, 2017, 2012, 2007, 2002) OR election_year NOT BETWEEN 1900 AND 2100)
 GROUP BY 1 ORDER BY 1;

DELETE FROM election_history
 WHERE state_code = 'UP' AND (election_year IN (2022, 2017, 2012, 2007, 2002) OR election_year NOT BETWEEN 1900 AND 2100);

INSERT INTO election_history (state_code, assembly_id, assembly_name, assembly_no, election_year, total_voters,
                              votes_polled, candidate_name, candidate_party, candidate_votes)
SELECT 'UP', * FROM new_history;

UPDATE assemblies a
   SET name = n.name, voters = n.voters, last_election_voters = n.last_election_voters, updated_at = now()
  FROM new_assemblies n
 WHERE a.assembly_id = n.assembly_id AND a.state_code = 'UP';

DO $$
DECLARE broken text;
BEGIN
  SELECT string_agg(b.part, ', ') INTO broken FROM untouched_before b JOIN (
    SELECT 'history' AS part, count(*) AS n, md5(coalesce(string_agg(h::text, '|' ORDER BY id), '')) AS digest
      FROM election_history h
     WHERE NOT (state_code = 'UP' AND election_year IN (2022, 2017, 2012, 2007, 2002))
    UNION ALL
    SELECT 'other_assemblies', count(*), md5(coalesce(string_agg(a::text, '|' ORDER BY id), '')) FROM assemblies a WHERE state_code <> 'UP'
    UNION ALL
    SELECT 'up_assembly_links', count(*), md5(string_agg(concat_ws(',', id, assembly_id, slug, district_id, district_name, zone_id, zone_name, no_of_booths), '|' ORDER BY id))
      FROM assemblies WHERE state_code = 'UP') x USING (part)
   WHERE (b.n, b.digest) IS DISTINCT FROM (x.n, x.digest);
  IF broken IS NOT NULL THEN RAISE EXCEPTION 'data outside the sync scope changed: %', broken; END IF;

  IF EXISTS (
    (SELECT assembly_id, assembly_name, assembly_no, election_year, total_voters, votes_polled, candidate_name, candidate_party, candidate_votes
       FROM election_history WHERE state_code = 'UP' AND election_year IN (2022, 2017, 2012, 2007, 2002)
     EXCEPT ALL SELECT * FROM new_history)
    UNION ALL
    (SELECT * FROM new_history EXCEPT ALL
     SELECT assembly_id, assembly_name, assembly_no, election_year, total_voters, votes_polled, candidate_name, candidate_party, candidate_votes
       FROM election_history WHERE state_code = 'UP' AND election_year IN (2022, 2017, 2012, 2007, 2002)))
  THEN RAISE EXCEPTION 'loaded rows differ from the input'; END IF;
END $$;

\echo -- result
SELECT election_year, count(*) AS rows, count(DISTINCT assembly_id) AS seats, sum(candidate_votes) AS votes
  FROM election_history WHERE state_code = 'UP' AND election_year >= 2002 GROUP BY 1 ORDER BY 1 DESC;
SELECT 'untouched parts verified' AS check, string_agg(part || '=' || n, ', ') FROM untouched_before;

\if :do_apply
  COMMIT;
  \echo APPLIED
\else
  ROLLBACK;
  \echo DRY RUN - rolled back, nothing changed
\endif
