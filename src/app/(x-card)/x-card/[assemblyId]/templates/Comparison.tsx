import {
  CardData,
  Stats,
  cardBase,
  Logo,
  cleanName,
  Badge,
  LeaderCircle,
  PartyLogo,
  formatBreakdown,
  CASTE_COLORS,
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 17: COMPARISON (Side-by-side face-off with progress)
// ═══════════════════════════════════════════════════════════════
export function Comparison({ data, stats }: { data: CardData; stats: Stats }) {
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
  const totalWins = (party1?.wins || 0) + (party2?.wins || 0) || 1

  return (
    <div
      data-card
      style={{
        ...cardBase,
        backgroundColor: '#ffffff',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
      }}
    >
      <div style={{ height: 5, backgroundColor: '#dc2626' }} />

      <div style={{ padding: '14px 20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <Logo />
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>
              {data.name}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>
              {cleanName(data.districtName)} District, {data.stateName}
            </div>
          </div>
          <Badge isReserved={data.isReserved} />
        </div>

        {party1 && party2 && (
          <>
            {/* Leader images + names */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={64}
                  borderColor="#dc2626"
                  borderWidth={3}
                />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <PartyLogo party={party1.name} size={22} />
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>
                      {party1.name}
                    </span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#dc2626' }}>
                    #{1} Most Wins
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: '#111827',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>VS</span>
                </div>
                {winDiff > 0 && (
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#dc2626', marginTop: 2 }}>
                    +{winDiff}
                  </span>
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  flex: 1,
                  flexDirection: 'row-reverse',
                }}
              >
                <LeaderCircle
                  party={party2.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={64}
                  borderColor="#94a3b8"
                  borderWidth={3}
                />
                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      justifyContent: 'flex-end',
                    }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#64748b' }}>
                      {party2.name}
                    </span>
                    <PartyLogo party={party2.name} size={22} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8' }}>#{2}</span>
                </div>
              </div>
            </div>

            {/* Win comparison progress bar */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 32, fontWeight: 900, color: '#dc2626' }}>
                  {party1.wins}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#94a3b8',
                    alignSelf: 'center',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  {`Wins Since ${data.historyStartYear}`}
                </span>
                <span style={{ fontSize: 32, fontWeight: 900, color: '#94a3b8' }}>
                  {party2.wins}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  height: 18,
                  borderRadius: 9,
                  overflow: 'hidden',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div
                  style={{
                    width: `${(party1.wins / totalWins) * 100}%`,
                    backgroundColor: '#dc2626',
                    borderRadius: '9px 0 0 9px',
                    minWidth: 20,
                  }}
                />
                <div
                  style={{
                    width: `${(party2.wins / totalWins) * 100}%`,
                    backgroundColor: '#94a3b8',
                    borderRadius: '0 9px 9px 0',
                    minWidth: 20,
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* Bloc comparison bars */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <div
            style={{ flex: 1, backgroundColor: '#fef2f2', borderRadius: 10, padding: '10px 12px' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 800, color: '#991b1b' }}>DMK Bloc</span>
              <span style={{ fontSize: 24, fontWeight: 900, color: '#dc2626' }}>{dmkBlocWins}</span>
            </div>
            <div
              style={{ height: 8, backgroundColor: '#fecaca', borderRadius: 4, overflow: 'hidden' }}
            >
              <div
                style={{
                  height: 8,
                  width: `${(dmkBlocWins / (dmkBlocWins + aiadmkBlocWins || 1)) * 100}%`,
                  backgroundColor: '#dc2626',
                  borderRadius: 4,
                  minWidth: 8,
                }}
              />
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#b91c1c',
                marginTop: 4,
                display: 'block',
              }}
            >
              {formatBreakdown(dmkBlocBreakdown)}
            </span>
          </div>
          <div
            style={{ flex: 1, backgroundColor: '#f0fdf4', borderRadius: 10, padding: '10px 12px' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 800, color: '#14532d' }}>AIADMK Bloc</span>
              <span style={{ fontSize: 24, fontWeight: 900, color: '#16a34a' }}>
                {aiadmkBlocWins}
              </span>
            </div>
            <div
              style={{ height: 8, backgroundColor: '#bbf7d0', borderRadius: 4, overflow: 'hidden' }}
            >
              <div
                style={{
                  height: 8,
                  width: `${(aiadmkBlocWins / (dmkBlocWins + aiadmkBlocWins || 1)) * 100}%`,
                  backgroundColor: '#16a34a',
                  borderRadius: 4,
                  minWidth: 8,
                }}
              />
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#15803d',
                marginTop: 4,
                display: 'block',
              }}
            >
              {formatBreakdown(aiadmkBlocBreakdown)}
            </span>
          </div>
        </div>

        {/* Bottom: demographics + voters */}
        <div style={{ display: 'flex', gap: 12, paddingTop: 12, borderTop: '2px solid #f1f5f9' }}>
          {data.topCastes.length > 0 &&
            data.topCastes.map((c, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: CASTE_COLORS[i],
                    display: 'block',
                  }}
                >
                  {c.percentage}%
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>{c.name}</span>
              </div>
            ))}
          <div style={{ width: 1, backgroundColor: '#e2e8f0' }} />
          <div style={{ width: 160 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#0f172a' }}>
                {data.voters ? formatNum(data.voters.total) : 'N/A'}
              </span>
              {voterGrowth !== null && (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: voterGrowth > 0 ? '#059669' : '#dc2626',
                  }}
                >
                  {voterGrowth > 0 ? '+' : ''}
                  {voterGrowth.toFixed(1)}%
                </span>
              )}
            </div>
            {data.voters && (
              <div style={{ marginTop: 2 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#2563eb', marginRight: 6 }}>
                  {formatNum(data.voters.male)} M
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#db2777' }}>
                  {formatNum(data.voters.female)} F
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
