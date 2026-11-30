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
// TEMPLATE 23: VERDICT (Courtroom split-verdict — clean, dramatic)
// ═══════════════════════════════════════════════════════════════
export function Verdict({ data, stats }: { data: CardData; stats: Stats }) {
  const {
    party1,
    party2,
    winDiff,
    dmkBlocWins,
    aiadmkBlocWins,
    dmkBlocBreakdown,
    aiadmkBlocBreakdown,
    voterGrowth,
    elections,
  } = stats
  const totalElections = elections.length

  return (
    <div
      data-card
      style={{
        ...cardBase,
        backgroundColor: '#ffffff',
        borderRadius: 14,
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
      }}
    >
      {/* Gold verdict banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
          padding: '16px 24px 14px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <Logo light />
          <Badge isReserved={data.isReserved} />
        </div>
        <div
          style={{
            display: 'inline-block',
            padding: '4px 20px',
            borderRadius: 4,
            backgroundColor: '#f59e0b',
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 900,
              color: '#1a1a2e',
              textTransform: 'uppercase',
              letterSpacing: 4,
            }}
          >
            THE VERDICT
          </span>
        </div>
        <h2
          style={{
            fontSize: 32,
            fontWeight: 900,
            color: '#f8fafc',
            margin: '4px 0 2px',
            lineHeight: 1,
            textTransform: 'uppercase',
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8', margin: 0 }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>
      </div>

      {/* Face-off — symmetrical centered */}
      {party1 && party2 && (
        <div style={{ display: 'flex', alignItems: 'stretch', padding: '20px 16px 16px' }}>
          {/* Winner side */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '16px 8px',
              backgroundColor: '#fefce8',
              borderRadius: 12,
              border: '2px solid #f59e0b',
            }}
          >
            <div style={{ position: 'relative' }}>
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={80}
                borderColor="#f59e0b"
                borderWidth={4}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: -4,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#f59e0b',
                  borderRadius: 4,
                  padding: '1px 8px',
                }}
              >
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    color: '#1a1a2e',
                    textTransform: 'uppercase',
                  }}
                >
                  {winDiff === 0 ? 'Tied' : 'Winner'}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14 }}>
              <PartyLogo party={party1.name} size={28} />
              <span style={{ fontSize: 20, fontWeight: 900, color: '#1a1a2e' }}>{party1.name}</span>
            </div>
            <span
              style={{
                fontSize: 56,
                fontWeight: 900,
                color: '#b45309',
                lineHeight: 1,
                marginTop: 4,
              }}
            >
              {party1.wins}
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#92400e' }}>
              wins out of {totalElections}
            </span>
          </div>

          {/* VS divider */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 6px',
            }}
          >
            <div style={{ width: 2, flex: 1, backgroundColor: '#e2e8f0' }} />
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: '#1a1a2e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '8px 0',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 900, color: '#f59e0b' }}>VS</span>
            </div>
            {winDiff > 0 && (
              <span style={{ fontSize: 13, fontWeight: 800, color: '#f59e0b', marginBottom: 4 }}>
                +{winDiff}
              </span>
            )}
            <div style={{ width: 2, flex: 1, backgroundColor: '#e2e8f0' }} />
          </div>

          {/* Runner-up side */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '16px 8px',
              backgroundColor: '#f8fafc',
              borderRadius: 12,
              border: '1px solid #e2e8f0',
            }}
          >
            <div style={{ position: 'relative' }}>
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={80}
                borderColor="#94a3b8"
                borderWidth={3}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: -4,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#94a3b8',
                  borderRadius: 4,
                  padding: '1px 8px',
                }}
              >
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    color: '#fff',
                    textTransform: 'uppercase',
                  }}
                >
                  {winDiff === 0 ? 'Tied' : 'Runner Up'}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14 }}>
              <PartyLogo party={party2.name} size={28} />
              <span style={{ fontSize: 20, fontWeight: 900, color: '#475569' }}>{party2.name}</span>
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
            <span style={{ fontSize: 13, fontWeight: 700, color: '#64748b' }}>
              wins out of {totalElections}
            </span>
          </div>
        </div>
      )}

      {/* Alliance blocs — horizontal pills */}
      <div style={{ display: 'flex', gap: 8, padding: '0 16px 12px' }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#fef2f2',
            borderRadius: 10,
            padding: '10px 12px',
            border: '1px solid #fecaca',
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 900, color: '#dc2626' }}>{dmkBlocWins}</span>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#dc2626' }}>DMK Bloc</span>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#991b1b', lineHeight: 1.3 }}>
              {formatBreakdown(dmkBlocBreakdown)}
            </div>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#f0fdf4',
            borderRadius: 10,
            padding: '10px 12px',
            border: '1px solid #bbf7d0',
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 900, color: '#16a34a' }}>{aiadmkBlocWins}</span>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#16a34a' }}>AIADMK Bloc</span>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#166534', lineHeight: 1.3 }}>
              {formatBreakdown(aiadmkBlocBreakdown)}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar — castes + voters */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 16px',
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
        }}
      >
        {data.topCastes.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div
              style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: CASTE_COLORS[i] }}
            />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>{c.name}</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: CASTE_COLORS[i] }}>
              {c.percentage}%
            </span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 17, fontWeight: 900, color: '#1a1a2e' }}>
          {data.voters ? formatNum(data.voters.total) : 'N/A'}
        </span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>voters</span>
        {voterGrowth !== null && (
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: voterGrowth > 0 ? '#16a34a' : '#dc2626',
            }}
          >
            {voterGrowth > 0 ? '+' : ''}
            {voterGrowth.toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  )
}
