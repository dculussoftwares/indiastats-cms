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

// TEMPLATE 8: NEON PULSE (Dark with vivid neon borders)
// ═══════════════════════════════════════════════════════════════
export function NeonPulse({ data, stats }: { data: CardData; stats: Stats }) {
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
      style={{
        ...cardBase,
        backgroundColor: '#020617',
        borderRadius: 12,
        border: '1px solid #1e293b',
        overflow: 'hidden',
      }}
    >
      {/* Neon top line */}
      <div
        style={{
          height: 3,
          background: 'linear-gradient(90deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7)',
        }}
      />

      {/* Header */}
      <div style={{ padding: '14px 20px', borderBottom: '1px solid #0f172a' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <Logo light />
          <Badge isReserved={data.isReserved} variant="dark" />
        </div>
        <h2
          style={{
            fontSize: 32,
            fontWeight: 900,
            color: '#f8fafc',
            margin: 0,
            lineHeight: 1,
            letterSpacing: -0.5,
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#475569', margin: '4px 0 0 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>
      </div>

      <div style={{ padding: '14px 20px' }}>
        <p
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#475569',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 14px 0',
          }}
        >
          {`MOST WINNING PARTIES (${stats.historyYearRange})`}
        </p>

        {party1 && party2 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <div
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
            >
              <div
                style={{
                  padding: 4,
                  borderRadius: 48,
                  background: 'linear-gradient(135deg, #ef4444, #f97316)',
                  boxShadow: '0 0 30px rgba(239,68,68,0.4)',
                }}
              >
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={76}
                  borderColor="#020617"
                  borderWidth={3}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <PartyLogo party={party1.name} size={26} />
                <span style={{ fontSize: 18, fontWeight: 700, color: '#f8fafc' }}>
                  {party1.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: '#ef4444',
                  lineHeight: 1,
                  marginTop: 2,
                  textShadow: '0 0 20px rgba(239,68,68,0.5)',
                }}
              >
                {party1.wins}
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>wins</span>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                margin: '0 6px',
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 23,
                  border: '2px solid #334155',
                  backgroundColor: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 900, color: '#94a3b8' }}>VS</span>
              </div>
              {winDiff > 0 && (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: '#ef4444',
                    marginTop: 4,
                    textShadow: '0 0 8px rgba(239,68,68,0.5)',
                  }}
                >
                  +{winDiff}
                </span>
              )}
            </div>

            <div
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
            >
              <div
                style={{
                  padding: 4,
                  borderRadius: 48,
                  background: 'linear-gradient(135deg, #64748b, #94a3b8)',
                  boxShadow: '0 0 20px rgba(148,163,184,0.25)',
                }}
              >
                <LeaderCircle
                  party={party2.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={76}
                  borderColor="#020617"
                  borderWidth={3}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <PartyLogo party={party2.name} size={26} />
                <span style={{ fontSize: 18, fontWeight: 700, color: '#94a3b8' }}>
                  {party2.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: '#94a3b8',
                  lineHeight: 1,
                  marginTop: 2,
                }}
              >
                {party2.wins}
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>wins</span>
            </div>
          </div>
        )}

        {/* Neon bloc cards */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <div
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 12,
              backgroundColor: '#0f172a',
              border: '1px solid #ef4444',
              boxShadow: '0 0 12px rgba(239,68,68,0.15), inset 0 0 12px rgba(239,68,68,0.05)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 4,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, color: '#fca5a5' }}>DMK Bloc</span>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#ef4444',
                  textShadow: '0 0 10px rgba(239,68,68,0.5)',
                }}
              >
                {dmkBlocWins}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#94a3b8' }}>
              {formatBreakdown(dmkBlocBreakdown)}
            </span>
          </div>
          <div
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 12,
              backgroundColor: '#0f172a',
              border: '1px solid #22c55e',
              boxShadow: '0 0 12px rgba(34,197,94,0.15), inset 0 0 12px rgba(34,197,94,0.05)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 4,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, color: '#86efac' }}>AIADMK Bloc</span>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#22c55e',
                  textShadow: '0 0 10px rgba(34,197,94,0.5)',
                }}
              >
                {aiadmkBlocWins}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#94a3b8' }}>
              {formatBreakdown(aiadmkBlocBreakdown)}
            </span>
          </div>
        </div>

        {/* Demographics row */}
        {data.topCastes.length > 0 && (
          <div
            style={{ display: 'flex', gap: 12, padding: '12px 0', borderTop: '1px solid #1e293b' }}
          >
            {data.topCastes.map((c, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  padding: '8px 0',
                  borderRadius: 10,
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                }}
              >
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 900,
                    color: CASTE_COLORS[i],
                    display: 'block',
                    textShadow: `0 0 12px ${CASTE_COLORS[i]}40`,
                  }}
                >
                  {c.percentage}%
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8' }}>{c.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Voter ticker */}
      <div
        style={{
          background: 'linear-gradient(90deg, #0f172a, #1e293b)',
          padding: '12px 20px',
          borderTop: '1px solid #1e293b',
        }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
