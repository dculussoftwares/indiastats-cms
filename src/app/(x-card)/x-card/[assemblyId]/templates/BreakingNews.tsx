import {
  CardData,
  Stats,
  cardBase,
  Logo,
  cleanName,
  Badge,
  LeaderCircle,
  PartyLogo,
  BlocSection,
  CASTE_COLORS,
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 10: BREAKING NEWS (TV ticker / lower-third style)
// ═══════════════════════════════════════════════════════════════
export function BreakingNews({ data, stats }: { data: CardData; stats: Stats }) {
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
        backgroundColor: '#0c1222',
        borderRadius: 0,
        overflow: 'hidden',
        border: '2px solid #1e293b',
      }}
    >
      {/* Breaking news bar */}
      <div
        style={{
          backgroundColor: '#dc2626',
          padding: '6px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 900,
            color: '#ffffff',
            textTransform: 'uppercase',
            letterSpacing: 3,
          }}
        >
          ELECTION DATA
        </span>
        <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.3)' }} />
        <Logo light />
      </div>

      {/* Assembly name banner */}
      <div
        style={{
          background: 'linear-gradient(90deg, #1e293b 0%, #0f172a 100%)',
          padding: '14px 20px',
          borderBottom: '3px solid #dc2626',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#ffffff',
                margin: 0,
                lineHeight: 1,
                textTransform: 'uppercase',
              }}
            >
              {data.name}
            </h2>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8', margin: '4px 0 0 0' }}>
              {cleanName(data.districtName)} District, {data.stateName}
            </p>
          </div>
          <Badge isReserved={data.isReserved} variant="dark" />
        </div>
      </div>

      {/* Main content */}
      <div style={{ padding: '14px 20px' }}>
        {/* Score strip */}
        {party1 && party2 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              marginBottom: 14,
              borderRadius: 8,
              overflow: 'hidden',
              border: '1px solid #1e293b',
            }}
          >
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                backgroundColor: '#1e293b',
              }}
            >
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={56}
                borderColor="#ef4444"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party1.name} size={20} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#ffffff' }}>
                    {party1.name}
                  </span>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: '#dc2626',
                  padding: '8px 14px',
                  borderRadius: 8,
                  textAlign: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#ffffff',
                    lineHeight: 1,
                    display: 'block',
                  }}
                >
                  {party1.wins}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#fecaca',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  WINS
                </span>
              </div>
            </div>

            <div
              style={{
                width: 44,
                backgroundColor: '#0f172a',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 900, color: '#475569' }}>VS</span>
              {winDiff > 0 && (
                <span style={{ fontSize: 11, fontWeight: 800, color: '#ef4444' }}>+{winDiff}</span>
              )}
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                backgroundColor: '#1e293b',
                flexDirection: 'row-reverse',
              }}
            >
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={56}
                borderColor="#64748b"
                borderWidth={3}
              />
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
              <div
                style={{
                  backgroundColor: '#374151',
                  padding: '8px 14px',
                  borderRadius: 8,
                  textAlign: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#e2e8f0',
                    lineHeight: 1,
                    display: 'block',
                  }}
                >
                  {party2.wins}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  WINS
                </span>
              </div>
            </div>
          </div>
        )}

        <p
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: '#475569',
            textTransform: 'uppercase',
            letterSpacing: 2,
            textAlign: 'center',
            margin: '0 0 10px 0',
          }}
        >
          {`ALLIANCE PERFORMANCE (${stats.historyYearRange})`}
        </p>

        {/* Bloc pills */}
        <BlocSection
          dmkWins={dmkBlocWins}
          aiadmkWins={aiadmkBlocWins}
          dmkBreakdown={dmkBlocBreakdown}
          aiadmkBreakdown={aiadmkBlocBreakdown}
          variant="dark"
        />

        {/* Demographics strip */}
        {data.topCastes.length > 0 && (
          <div
            style={{
              display: 'flex',
              gap: 8,
              marginTop: 12,
              paddingTop: 12,
              borderTop: '1px solid #1e293b',
            }}
          >
            {data.topCastes.map((c, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  backgroundColor: '#1e293b',
                  borderRadius: 8,
                  padding: '8px 12px',
                  textAlign: 'center',
                  borderTop: `3px solid ${CASTE_COLORS[i]}`,
                }}
              >
                <span style={{ fontSize: 22, fontWeight: 900, color: '#ffffff', display: 'block' }}>
                  {c.percentage}%
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8' }}>{c.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom ticker */}
      <div
        style={{
          backgroundColor: '#dc2626',
          padding: '10px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: '#fecaca',
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          VOTERS
        </span>
        <span style={{ fontSize: 20, fontWeight: 900, color: '#ffffff' }}>
          {data.voters ? formatNum(data.voters.total) : 'N/A'}
        </span>
        {voterGrowth !== null && (
          <span style={{ fontSize: 13, fontWeight: 800, color: '#fef3c7' }}>
            {voterGrowth > 0 ? '+' : ''}
            {voterGrowth.toFixed(1)}%
          </span>
        )}
        {data.voters && (
          <>
            <div style={{ width: 1, height: 16, backgroundColor: 'rgba(255,255,255,0.3)' }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#fecaca' }}>
              {formatNum(data.voters.male)} Male
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#fecaca' }}>
              {formatNum(data.voters.female)} Female
            </span>
          </>
        )}
      </div>
    </div>
  )
}
