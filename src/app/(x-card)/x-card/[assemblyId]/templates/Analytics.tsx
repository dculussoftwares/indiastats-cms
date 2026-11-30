import {
  CardData,
  Stats,
  cardBase,
  Logo,
  Badge,
  cleanName,
  DonutChart,
  formatBreakdown,
  MiniBarChart,
  SemiCircleGauge,
  CASTE_COLORS,
  LeaderCircle,
  PartyLogo,
  VoterStats,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 16: ANALYTICS (Chart-heavy, data dashboard)
// ═══════════════════════════════════════════════════════════════
export function Analytics({ data, stats }: { data: CardData; stats: Stats }) {
  const {
    party1,
    party2,
    winDiff,
    dmkBlocWins,
    aiadmkBlocWins,
    dmkBlocBreakdown,
    aiadmkBlocBreakdown,
    voterGrowth,
  } = stats

  return (
    <div
      data-card
      style={{ ...cardBase, backgroundColor: '#0f172a', borderRadius: 12, overflow: 'hidden' }}
    >
      <div
        style={{
          padding: '14px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #1e293b',
        }}
      >
        <Logo light />
        <Badge isReserved={data.isReserved} variant="dark" />
      </div>

      <div style={{ padding: '12px 20px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#f8fafc', margin: 0, lineHeight: 1 }}>
          {data.name}
        </h2>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#475569', margin: '4px 0 14px 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>

        {/* Three-column chart row */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
          {/* Bloc donut */}
          <div
            style={{
              backgroundColor: '#1e293b',
              borderRadius: 10,
              padding: 12,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#475569',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                margin: '0 0 8px 0',
              }}
            >
              Bloc Wins
            </p>
            <DonutChart
              size={96}
              strokeWidth={14}
              dark
              segments={[
                { value: dmkBlocWins, color: '#ef4444' },
                { value: aiadmkBlocWins, color: '#22c55e' },
              ]}
              centerLabel={`${dmkBlocWins + aiadmkBlocWins}`}
              centerSub="total"
            />
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#ef4444' }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fca5a5' }}>
                  DMK {dmkBlocWins}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#22c55e' }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: '#86efac' }}>
                  AIADMK {aiadmkBlocWins}
                </span>
              </div>
            </div>
            <div style={{ marginTop: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>
                {formatBreakdown(dmkBlocBreakdown)}
              </span>
            </div>
            <div>
              <span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>
                {formatBreakdown(aiadmkBlocBreakdown)}
              </span>
            </div>
          </div>

          {/* Party wins bar chart */}
          <div
            style={{
              backgroundColor: '#1e293b',
              borderRadius: 10,
              padding: 12,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#475569',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                margin: '0 0 8px 0',
              }}
            >
              Party Wins
            </p>
            {party1 && party2 && (
              <MiniBarChart
                dark
                height={100}
                bars={[
                  { label: party1.name, value: party1.wins, color: '#ef4444' },
                  { label: party2.name, value: party2.wins, color: '#64748b' },
                  ...Object.entries(stats.partyWins)
                    .filter(([p]) => p !== party1.name && p !== party2.name)
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 2)
                    .map(([p, w]) => ({ label: p, value: w, color: '#475569' })),
                ]}
              />
            )}
          </div>

          {/* Demographics gauges */}
          <div
            style={{
              backgroundColor: '#1e293b',
              borderRadius: 10,
              padding: 12,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#475569',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                margin: '0 0 6px 0',
              }}
            >
              Demographics
            </p>
            {data.topCastes.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
                {data.topCastes.map((c, i) => (
                  <SemiCircleGauge
                    key={i}
                    value={c.percentage}
                    max={50}
                    color={CASTE_COLORS[i]}
                    label={c.name}
                    size={80}
                    dark
                  />
                ))}
              </div>
            ) : (
              <span style={{ fontSize: 12, color: '#64748b' }}>N/A</span>
            )}
          </div>
        </div>

        {/* Party face-off strip */}
        {party1 && party2 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: '#1e293b',
              borderRadius: 10,
              padding: '10px 14px',
            }}
          >
            <LeaderCircle
              party={party1.name}
              stateCode={data.stateCode ?? 'TN'}
              size={52}
              borderColor="#ef4444"
              borderWidth={3}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <PartyLogo party={party1.name} size={20} />
                <span style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>
                  {party1.name}
                </span>
              </div>
            </div>
            <span style={{ fontSize: 36, fontWeight: 900, color: '#ef4444' }}>{party1.wins}</span>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, color: '#64748b' }}>VS</span>
            </div>
            <span style={{ fontSize: 36, fontWeight: 900, color: '#94a3b8' }}>{party2.wins}</span>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  justifyContent: 'flex-end',
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 700, color: '#94a3b8' }}>
                  {party2.name}
                </span>
                <PartyLogo party={party2.name} size={20} />
              </div>
            </div>
            <LeaderCircle
              party={party2.name}
              stateCode={data.stateCode ?? 'TN'}
              size={52}
              borderColor="#64748b"
              borderWidth={3}
            />
            {winDiff > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  top: -8,
                  fontSize: 11,
                  fontWeight: 800,
                  color: '#ef4444',
                  backgroundColor: '#1e293b',
                  padding: '1px 6px',
                  borderRadius: 4,
                }}
              >
                +{winDiff}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Voter footer */}
      <div
        style={{
          backgroundColor: '#1e293b',
          padding: '12px 20px',
          marginTop: 12,
          borderTop: '1px solid #334155',
        }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
