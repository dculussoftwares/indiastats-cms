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
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 21: FIGHT NIGHT (UFC/boxing poster — WHO DOMINATES?)
// ═══════════════════════════════════════════════════════════════
export function FightNight({ data, stats }: { data: CardData; stats: Stats }) {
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
  const winner = dmkBlocWins >= aiadmkBlocWins ? 'DMK' : 'AIADMK'

  return (
    <div
      data-card
      style={{ ...cardBase, backgroundColor: '#000000', borderRadius: 0, overflow: 'hidden' }}
    >
      {/* Fight poster top */}
      <div
        style={{
          background: 'linear-gradient(180deg, #450a0a 0%, #000000 100%)',
          padding: '16px 24px 0',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Logo light />
          <Badge isReserved={data.isReserved} variant="dark" />
        </div>
        <p
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#dc2626',
            textTransform: 'uppercase',
            letterSpacing: 4,
            margin: '0 0 4px 0',
          }}
        >
          WHO DOMINATES?
        </p>
        <h2
          style={{
            fontSize: 34,
            fontWeight: 900,
            color: '#ffffff',
            margin: '0 0 4px 0',
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#71717a', margin: '0 0 14px 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>
      </div>

      {/* Fight card - dramatic face off */}
      {party1 && party2 && (
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'stretch' }}>
            {/* Red corner */}
            <div
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #450a0a 0%, #1c1917 100%)',
                padding: '20px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                borderRight: '2px solid #dc2626',
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: '#dc2626',
                  textTransform: 'uppercase',
                  letterSpacing: 3,
                  margin: '0 0 10px 0',
                }}
              >
                RED CORNER
              </p>
              <div style={{ boxShadow: '0 0 30px rgba(220,38,38,0.6)', borderRadius: 48 }}>
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={88}
                  borderColor="#dc2626"
                  borderWidth={4}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 }}>
                <PartyLogo party={party1.name} size={28} />
                <span style={{ fontSize: 20, fontWeight: 900, color: '#ffffff' }}>
                  {party1.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  color: '#dc2626',
                  lineHeight: 1,
                  marginTop: 4,
                  textShadow: '0 0 30px rgba(220,38,38,0.5)',
                }}
              >
                {party1.wins}
              </span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#71717a' }}>WINS</span>
            </div>

            {/* VS center */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 2,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  background: 'linear-gradient(135deg, #dc2626, #f59e0b)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '3px solid #000',
                  boxShadow: '0 0 20px rgba(220,38,38,0.5)',
                }}
              >
                <span style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>VS</span>
              </div>
              {winDiff > 0 && (
                <div style={{ textAlign: 'center', marginTop: 4 }}>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 900,
                      color: '#f59e0b',
                      textShadow: '0 0 8px rgba(245,158,11,0.5)',
                    }}
                  >
                    +{winDiff}
                  </span>
                </div>
              )}
            </div>

            {/* Blue corner */}
            <div
              style={{
                flex: 1,
                background: 'linear-gradient(225deg, #1e293b 0%, #1c1917 100%)',
                padding: '20px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                borderLeft: '2px solid #475569',
              }}
            >
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: 3,
                  margin: '0 0 10px 0',
                }}
              >
                BLUE CORNER
              </p>
              <div style={{ boxShadow: '0 0 20px rgba(100,116,139,0.4)', borderRadius: 48 }}>
                <LeaderCircle
                  party={party2.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={88}
                  borderColor="#64748b"
                  borderWidth={4}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 }}>
                <PartyLogo party={party2.name} size={28} />
                <span style={{ fontSize: 20, fontWeight: 900, color: '#94a3b8' }}>
                  {party2.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  color: '#94a3b8',
                  lineHeight: 1,
                  marginTop: 4,
                }}
              >
                {party2.wins}
              </span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#71717a' }}>WINS</span>
            </div>
          </div>
        </div>
      )}

      {/* Stats strip */}
      <div
        style={{ backgroundColor: '#0a0a0a', padding: '12px 20px', borderTop: '1px solid #27272a' }}
      >
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: '#18181b',
              borderRadius: 8,
              padding: '8px 12px',
              borderLeft: '3px solid #dc2626',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#fca5a5' }}>DMK Bloc</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#dc2626' }}>{dmkBlocWins}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#71717a' }}>
              {formatBreakdown(dmkBlocBreakdown)}
            </span>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: '#18181b',
              borderRadius: 8,
              padding: '8px 12px',
              borderLeft: '3px solid #22c55e',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#86efac' }}>AIADMK Bloc</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#22c55e' }}>
                {aiadmkBlocWins}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#71717a' }}>
              {formatBreakdown(aiadmkBlocBreakdown)}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {data.topCastes.map((c, i) => (
              <span key={i} style={{ fontSize: 13, fontWeight: 700, color: '#a1a1aa' }}>
                <span style={{ color: CASTE_COLORS[i], fontWeight: 900 }}>{c.percentage}%</span>{' '}
                {c.name}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: '#ffffff' }}>
              {data.voters ? formatNum(data.voters.total) : 'N/A'}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#71717a' }}>voters</span>
            {voterGrowth !== null && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: voterGrowth > 0 ? '#4ade80' : '#f87171',
                }}
              >
                {voterGrowth > 0 ? '+' : ''}
                {voterGrowth.toFixed(1)}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom verdict */}
      <div
        style={{
          background: 'linear-gradient(90deg, #dc2626, #f59e0b)',
          padding: '8px 20px',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 900,
            color: '#ffffff',
            textTransform: 'uppercase',
            letterSpacing: 3,
          }}
        >
          {winner} BLOC DOMINATES THIS CONSTITUENCY
        </span>
      </div>
    </div>
  )
}
