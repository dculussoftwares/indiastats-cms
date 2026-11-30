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
// TEMPLATE 2: RED BANNER (Bold red header, dramatic contrast)
// ═══════════════════════════════════════════════════════════════
export function RedBanner({ data, stats }: { data: CardData; stats: Stats }) {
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
        backgroundColor: '#ffffff',
        borderRadius: 12,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        overflow: 'hidden',
      }}
    >
      {/* Red header banner */}
      <div style={{ backgroundColor: '#dc2626', padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
                <div style={{ width: 5, height: 8, backgroundColor: '#fca5a5', borderRadius: 1 }} />
                <div
                  style={{ width: 5, height: 14, backgroundColor: '#fca5a5', borderRadius: 1 }}
                />
                <div
                  style={{ width: 5, height: 20, backgroundColor: '#fca5a5', borderRadius: 1 }}
                />
              </div>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#ffffff',
                  marginLeft: 4,
                  lineHeight: 1,
                }}
              >
                IndiaStats.org
              </span>
            </div>
            <h2
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: '#ffffff',
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              {data.name}
            </h2>
            <p style={{ fontSize: 15, fontWeight: 500, color: '#fecaca', margin: '4px 0 0 0' }}>
              {cleanName(data.districtName)} District, {data.stateName}
            </p>
          </div>
          <div
            style={{
              backgroundColor: data.isReserved ? '#ffffff' : 'rgba(255,255,255,0.2)',
              color: data.isReserved ? '#dc2626' : '#ffffff',
              padding: '5px 12px',
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              marginTop: 4,
            }}
          >
            {data.isReserved ? 'RESERVED (SC/ST)' : 'GENERAL'}
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px' }}>
        {/* Party face-off - horizontal layout */}
        <p
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 12px 0',
          }}
        >
          {`MOST WINNING PARTIES (${stats.historyYearRange})`}
        </p>

        {party1 && (
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16, gap: 12 }}>
            {/* Party 1 row */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: '#fef2f2',
                borderRadius: 12,
                padding: '12px 14px',
                border: '2px solid #fecaca',
              }}
            >
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={64}
                borderColor="#dc2626"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <PartyLogo party={party1.name} size={24} />
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>
                    {party1.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 38, fontWeight: 900, color: '#dc2626' }}>{party1.wins}</span>
            </div>

            {/* Only one party may have won in the history window */}
            {party2 && (
              <>
                {/* VS */}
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

                {/* Party 2 row */}
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    backgroundColor: '#f9fafb',
                    borderRadius: 12,
                    padding: '12px 14px',
                    border: '2px solid #e5e7eb',
                  }}
                >
                  <LeaderCircle
                    party={party2.name}
                    stateCode={data.stateCode ?? 'TN'}
                    size={64}
                    borderColor="#6b7280"
                    borderWidth={3}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <PartyLogo party={party2.name} size={24} />
                      <span style={{ fontSize: 16, fontWeight: 700, color: '#6b7280' }}>
                        {party2.name}
                      </span>
                    </div>
                  </div>
                  <span style={{ fontSize: 38, fontWeight: 900, color: '#6b7280' }}>
                    {party2.wins}
                  </span>
                </div>
              </>
            )}
          </div>
        )}

        {/* Bloc pills */}
        <BlocSection
          dmkWins={dmkBlocWins}
          aiadmkWins={aiadmkBlocWins}
          dmkBreakdown={dmkBlocBreakdown}
          aiadmkBreakdown={aiadmkBlocBreakdown}
          variant="colored"
        />

        {/* Caste + Voter row */}
        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
          {/* Castes */}
          {data.topCastes.length > 0 && (
            <div
              style={{
                flex: 1,
                backgroundColor: '#f8fafc',
                borderRadius: 12,
                padding: '12px 14px',
                border: '1px solid #e2e8f0',
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: 1.5,
                  margin: '0 0 10px 0',
                }}
              >
                Demographics (Est.)
              </p>
              {data.topCastes.map((c, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: i < data.topCastes.length - 1 ? 8 : 0,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: CASTE_COLORS[i],
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#374151', flex: 1 }}>
                    {c.name}
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: CASTE_COLORS[i] }}>
                    {c.percentage}%
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Voters */}
          <div
            style={{
              width: 200,
              backgroundColor: '#f8fafc',
              borderRadius: 12,
              padding: '12px 14px',
              border: '1px solid #e2e8f0',
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#64748b',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                margin: '0 0 6px 0',
              }}
            >
              Voters
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: '#111827' }}>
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
              <>
                <div
                  style={{
                    display: 'flex',
                    height: 8,
                    borderRadius: 4,
                    overflow: 'hidden',
                    marginBottom: 6,
                  }}
                >
                  <div
                    style={{
                      width: `${data.voters.total ? (data.voters.male / data.voters.total) * 100 : 0}%`,
                      backgroundColor: '#3b82f6',
                    }}
                  />
                  <div
                    style={{
                      width: `${data.voters.total ? (data.voters.female / data.voters.total) * 100 : 0}%`,
                      backgroundColor: '#ec4899',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
                    {formatNum(data.voters.male)} M
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#db2777' }}>
                    {formatNum(data.voters.female)} F
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
