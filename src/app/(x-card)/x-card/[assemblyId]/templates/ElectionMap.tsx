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
// TEMPLATE 20: ELECTION MAP (Clean infographic with visual bars)
// ═══════════════════════════════════════════════════════════════
export function ElectionMap({ data, stats }: { data: CardData; stats: Stats }) {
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
  const totalBloc = dmkBlocWins + aiadmkBlocWins || 1

  return (
    <div
      data-card
      style={{
        ...cardBase,
        backgroundColor: '#fafaf9',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid #d6d3d1',
      }}
    >
      {/* Clean header */}
      <div
        style={{
          backgroundColor: '#ffffff',
          padding: '14px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '2px solid #111827',
        }}
      >
        <Logo />
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: '#111827', margin: 0, lineHeight: 1 }}>
            {data.name}
          </h2>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#78716c', margin: '2px 0 0 0' }}>
            {cleanName(data.districtName)} District, {data.stateName}
          </p>
        </div>
        <Badge isReserved={data.isReserved} />
      </div>

      <div style={{ padding: '16px 22px' }}>
        {/* Party battle with visual bar */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: '#111827',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 12px 0',
          }}
        >
          {`Most Winning Parties (${stats.historyYearRange})`}
        </p>

        {party1 && party2 && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={60}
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
                </div>
                <span
                  style={{ fontSize: 38, fontWeight: 900, color: '#dc2626', marginLeft: 'auto' }}
                >
                  {party1.wins}
                </span>
              </div>

              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#111827',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>VS</span>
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
                  size={60}
                  borderColor="#78716c"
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
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#78716c' }}>
                      {party2.name}
                    </span>
                    <PartyLogo party={party2.name} size={22} />
                  </div>
                </div>
                <span
                  style={{ fontSize: 38, fontWeight: 900, color: '#a8a29e', marginRight: 'auto' }}
                >
                  {party2.wins}
                </span>
              </div>
            </div>

            {/* Stacked bar */}
            <div
              style={{
                display: 'flex',
                height: 12,
                borderRadius: 6,
                overflow: 'hidden',
                marginBottom: 4,
                border: '1px solid #d6d3d1',
              }}
            >
              <div
                style={{
                  width: `${(party1.wins / (party1.wins + party2.wins)) * 100}%`,
                  backgroundColor: '#dc2626',
                }}
              />
              <div
                style={{
                  width: `${(party2.wins / (party1.wins + party2.wins)) * 100}%`,
                  backgroundColor: '#a8a29e',
                }}
              />
            </div>
            {winDiff > 0 && (
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#dc2626',
                  textAlign: 'center',
                  margin: '0 0 12px 0',
                }}
              >
                {party1.name} leads by +{winDiff} wins
              </p>
            )}
          </>
        )}

        {/* Alliance split bar */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: '#111827',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 8px 0',
          }}
        >
          Alliance Bloc Wins
        </p>
        <div
          style={{
            display: 'flex',
            height: 32,
            borderRadius: 8,
            overflow: 'hidden',
            marginBottom: 6,
            border: '1px solid #d6d3d1',
          }}
        >
          <div
            style={{
              width: `${(dmkBlocWins / totalBloc) * 100}%`,
              backgroundColor: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 50,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>DMK {dmkBlocWins}</span>
          </div>
          <div
            style={{
              width: `${(aiadmkBlocWins / totalBloc) * 100}%`,
              backgroundColor: '#16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 50,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>
              AIADMK {aiadmkBlocWins}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#b91c1c' }}>
            {formatBreakdown(dmkBlocBreakdown)}
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#15803d' }}>
            {formatBreakdown(aiadmkBlocBreakdown)}
          </span>
        </div>

        {/* Demographics + Voters in columns */}
        <div style={{ display: 'flex', gap: 16, paddingTop: 14, borderTop: '2px solid #d6d3d1' }}>
          {data.topCastes.length > 0 && (
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#111827',
                  textTransform: 'uppercase',
                  letterSpacing: 1.5,
                  margin: '0 0 8px 0',
                }}
              >
                Demographics (Est.)
              </p>
              {data.topCastes.map((c, i) => (
                <div key={i} style={{ marginBottom: 6 }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#44403c' }}>
                      {c.name}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 800, color: CASTE_COLORS[i] }}>
                      {c.percentage}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 6,
                      backgroundColor: '#e7e5e4',
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: 6,
                        width: `${Math.min(c.percentage * 2, 100)}%`,
                        backgroundColor: CASTE_COLORS[i],
                        borderRadius: 3,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          <div style={{ width: 1, backgroundColor: '#d6d3d1' }} />
          <div style={{ width: 160 }}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: '#111827',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                margin: '0 0 8px 0',
              }}
            >
              Voters
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 6 }}>
              <span style={{ fontSize: 26, fontWeight: 900, color: '#111827' }}>
                {data.voters ? formatNum(data.voters.total) : 'N/A'}
              </span>
              {voterGrowth !== null && (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: 4,
                    backgroundColor: voterGrowth > 0 ? '#d1fae5' : '#fee2e2',
                    color: voterGrowth > 0 ? '#059669' : '#dc2626',
                  }}
                >
                  {voterGrowth > 0 ? '+' : ''}
                  {voterGrowth.toFixed(1)}%
                </span>
              )}
            </div>
            {data.voters && (
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#2563eb' }}>
                  {formatNum(data.voters.male)} M
                </span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#db2777' }}>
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
