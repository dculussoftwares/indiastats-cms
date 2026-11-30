import {
  CardData,
  Stats,
  cardBase,
  cleanName,
  LeaderCircle,
  PartyLogo,
  BlocSection,
  CASTE_COLORS,
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 9: CHAMPIONSHIP (Gold/trophy themed, winner focus)
// ═══════════════════════════════════════════════════════════════
export function Championship({ data, stats }: { data: CardData; stats: Stats }) {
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
        backgroundColor: '#fffbeb',
        borderRadius: 12,
        border: '2px solid #d97706',
        overflow: 'hidden',
      }}
    >
      {/* Gold header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #78350f 0%, #92400e 30%, #b45309 60%, #d97706 100%)',
          padding: '16px 22px',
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
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
              <div style={{ width: 6, height: 10, backgroundColor: '#fcd34d', borderRadius: 1 }} />
              <div style={{ width: 6, height: 16, backgroundColor: '#fcd34d', borderRadius: 1 }} />
              <div style={{ width: 6, height: 22, backgroundColor: '#fcd34d', borderRadius: 1 }} />
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#fef3c7',
                marginLeft: 4,
                lineHeight: 1,
              }}
            >
              IndiaStats
            </span>
            <span style={{ fontSize: 20, fontWeight: 400, color: '#d97706', lineHeight: 1 }}>
              .org
            </span>
          </div>
          <div
            style={{
              backgroundColor: data.isReserved ? '#dc2626' : 'rgba(254,243,199,0.2)',
              color: data.isReserved ? '#fff' : '#fef3c7',
              padding: '5px 12px',
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            {data.isReserved ? 'RESERVED (SC/ST)' : 'GENERAL'}
          </div>
        </div>
        <h2 style={{ fontSize: 30, fontWeight: 900, color: '#fef3c7', margin: 0, lineHeight: 1.1 }}>
          {data.name}
        </h2>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#fbbf24', margin: '4px 0 0 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>
      </div>

      <div style={{ padding: '16px 22px' }}>
        {/* Champion spotlight */}
        {party1 && party2 && (
          <>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                marginBottom: 16,
                padding: '14px 16px',
                backgroundColor: '#ffffff',
                borderRadius: 14,
                border: '2px solid #f59e0b',
                boxShadow: '0 4px 12px rgba(217,119,6,0.15)',
              }}
            >
              <div style={{ position: 'relative' }}>
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={80}
                  borderColor="#d97706"
                  borderWidth={4}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #fffbeb',
                  }}
                >
                  <span style={{ fontSize: 14 }}>&#9733;</span>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <PartyLogo party={party1.name} size={26} />
                  <span style={{ fontSize: 20, fontWeight: 800, color: '#111827' }}>
                    {party1.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#92400e',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  {`Most Wins (${stats.historyYearRange})`}
                </span>
              </div>
              <div style={{ textAlign: 'center' }}>
                <span
                  style={{
                    fontSize: 50,
                    fontWeight: 900,
                    color: '#b45309',
                    lineHeight: 1,
                    display: 'block',
                  }}
                >
                  {party1.wins}
                </span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#92400e' }}>wins</span>
              </div>
            </div>

            {/* Runner up */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 16,
                padding: '10px 16px',
                backgroundColor: '#f8fafc',
                borderRadius: 12,
                border: '1px solid #e2e8f0',
              }}
            >
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={52}
                borderColor="#9ca3af"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party2.name} size={20} />
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#6b7280' }}>
                    {party2.name}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#9ca3af', marginLeft: 4 }}>
                    Runner Up
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 36, fontWeight: 900, color: '#9ca3af' }}>{party2.wins}</span>
              {winDiff > 0 && (
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: '#b45309',
                    backgroundColor: '#fef3c7',
                    padding: '2px 8px',
                    borderRadius: 6,
                  }}
                >
                  +{winDiff}
                </span>
              )}
            </div>
          </>
        )}

        {/* Blocs */}
        <BlocSection
          dmkWins={dmkBlocWins}
          aiadmkWins={aiadmkBlocWins}
          dmkBreakdown={dmkBlocBreakdown}
          aiadmkBreakdown={aiadmkBlocBreakdown}
          variant="colored"
        />

        {/* Demographics + voters */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 14,
            paddingTop: 14,
            borderTop: '2px solid #fde68a',
          }}
        >
          {data.topCastes.length > 0 && (
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#92400e',
                  textTransform: 'uppercase',
                  letterSpacing: 1.5,
                  margin: '0 0 8px 0',
                }}
              >
                Demographics (Est.)
              </p>
              {data.topCastes.map((c, i) => (
                <div
                  key={i}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: CASTE_COLORS[i],
                    }}
                  />
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#374151', flex: 1 }}>
                    {c.name}
                  </span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: CASTE_COLORS[i] }}>
                    {c.percentage}%
                  </span>
                </div>
              ))}
            </div>
          )}
          <div style={{ width: 1, backgroundColor: '#fde68a' }} />
          <div style={{ width: 150 }}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#92400e',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                margin: '0 0 6px 0',
              }}
            >
              Voters
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: '#111827' }}>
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
              <div style={{ marginTop: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#2563eb', marginRight: 8 }}>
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
