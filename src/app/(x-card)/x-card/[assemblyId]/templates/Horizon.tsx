import {
  CardData,
  Stats,
  cardBase,
  Logo,
  Badge,
  cleanName,
  LeaderCircle,
  PartyLogo,
  formatBreakdown,
  CASTE_COLORS,
  VoterStats,
} from '../card-kit'

// TEMPLATE 14: HORIZON (Wide horizontal bars, data-heavy)
// ═══════════════════════════════════════════════════════════════
export function Horizon({ data, stats }: { data: CardData; stats: Stats }) {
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
  const totalBlocWins = dmkBlocWins + aiadmkBlocWins || 1

  return (
    <div
      data-card
      style={{ ...cardBase, backgroundColor: '#0f172a', borderRadius: 12, overflow: 'hidden' }}
    >
      {/* Header */}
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

      <div style={{ padding: '14px 20px' }}>
        <h2
          style={{
            fontSize: 32,
            fontWeight: 900,
            color: '#f8fafc',
            margin: '0 0 2px 0',
            lineHeight: 1,
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#475569', margin: '0 0 16px 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>

        {/* Horizontal bar comparison */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#475569',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 10px 0',
          }}
        >
          {`MOST WINNING PARTIES (${stats.historyYearRange})`}
        </p>

        {party1 && (
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={44}
                borderColor="#ef4444"
                borderWidth={2}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <PartyLogo party={party1.name} size={20} />
                <span style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>
                  {party1.name}
                </span>
              </div>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#ef4444', marginLeft: 'auto' }}>
                {party1.wins}
              </span>
            </div>
            <div
              style={{
                height: 14,
                backgroundColor: '#1e293b',
                borderRadius: 7,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: 14,
                  width: `${Math.min((party1.wins / (party1.wins + (party2?.wins || 0))) * 100, 100)}%`,
                  backgroundColor: '#ef4444',
                  borderRadius: 7,
                  minWidth: 20,
                }}
              />
            </div>
          </div>
        )}

        {party2 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={44}
                borderColor="#64748b"
                borderWidth={2}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <PartyLogo party={party2.name} size={20} />
                <span style={{ fontSize: 15, fontWeight: 700, color: '#94a3b8' }}>
                  {party2.name}
                </span>
              </div>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#94a3b8', marginLeft: 'auto' }}>
                {party2.wins}
              </span>
              {winDiff > 0 && (
                <span style={{ fontSize: 13, fontWeight: 800, color: '#ef4444' }}>
                  (-{winDiff})
                </span>
              )}
            </div>
            <div
              style={{
                height: 14,
                backgroundColor: '#1e293b',
                borderRadius: 7,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: 14,
                  width: `${Math.min((party2.wins / (party1?.wins || 1 + party2.wins)) * 100, 100)}%`,
                  backgroundColor: '#64748b',
                  borderRadius: 7,
                  minWidth: 20,
                }}
              />
            </div>
          </div>
        )}

        {/* Bloc horizontal bar */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#475569',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 8px 0',
          }}
        >
          ALLIANCE BLOC WINS
        </p>
        <div
          style={{
            display: 'flex',
            height: 36,
            borderRadius: 8,
            overflow: 'hidden',
            marginBottom: 6,
          }}
        >
          <div
            style={{
              width: `${(dmkBlocWins / totalBlocWins) * 100}%`,
              backgroundColor: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 60,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>DMK {dmkBlocWins}</span>
          </div>
          <div
            style={{
              width: `${(aiadmkBlocWins / totalBlocWins) * 100}%`,
              backgroundColor: '#16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 60,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>
              AIADMK {aiadmkBlocWins}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#fca5a5' }}>
            {formatBreakdown(dmkBlocBreakdown)}
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#86efac' }}>
            {formatBreakdown(aiadmkBlocBreakdown)}
          </span>
        </div>

        {/* Demographics bar */}
        {data.topCastes.length > 0 && (
          <>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#475569',
                textTransform: 'uppercase',
                letterSpacing: 2,
                margin: '0 0 8px 0',
              }}
            >
              KEY DEMOGRAPHICS (EST.)
            </p>
            <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
              {data.topCastes.map((c, i) => (
                <div key={i} style={{ flex: 1 }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8' }}>
                      {c.name}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 800, color: CASTE_COLORS[i] }}>
                      {c.percentage}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 10,
                      backgroundColor: '#1e293b',
                      borderRadius: 5,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: 10,
                        width: `${Math.min(c.percentage * 2, 100)}%`,
                        backgroundColor: CASTE_COLORS[i],
                        borderRadius: 5,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Voter footer */}
      <div
        style={{ backgroundColor: '#1e293b', padding: '12px 20px', borderTop: '1px solid #334155' }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
