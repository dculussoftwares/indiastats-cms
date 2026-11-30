import {
  CardData,
  Stats,
  cardBase,
  cleanName,
  LeaderCircle,
  PartyLogo,
  DonutChart,
  formatBreakdown,
  MiniBarChart,
  CASTE_COLORS,
  VoterStats,
} from '../card-kit'

// TEMPLATE 12: STEEL FRAME (Industrial, metallic feel)
// ═══════════════════════════════════════════════════════════════
export function SteelFrame({ data, stats }: { data: CardData; stats: Stats }) {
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
        backgroundColor: '#1a1a2e',
        borderRadius: 4,
        border: '2px solid #3a3a5c',
        overflow: 'hidden',
      }}
    >
      {/* Top bar with metallic gradient */}
      <div style={{ background: 'linear-gradient(90deg, #3a3a5c, #5a5a8c, #3a3a5c)', height: 4 }} />

      <div style={{ padding: '14px 20px', borderBottom: '1px solid #2a2a4a' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
              <div style={{ width: 6, height: 10, backgroundColor: '#7c7cac', borderRadius: 1 }} />
              <div style={{ width: 6, height: 16, backgroundColor: '#9c9ccc', borderRadius: 1 }} />
              <div style={{ width: 6, height: 22, backgroundColor: '#bcbcec', borderRadius: 1 }} />
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#e2e2ff',
                marginLeft: 4,
                lineHeight: 1,
              }}
            >
              IndiaStats
            </span>
            <span style={{ fontSize: 20, fontWeight: 400, color: '#6a6a9a', lineHeight: 1 }}>
              .org
            </span>
          </div>
          <div
            style={{
              backgroundColor: data.isReserved ? '#dc2626' : '#2a2a4a',
              color: data.isReserved ? '#fff' : '#9a9acc',
              padding: '5px 12px',
              borderRadius: 4,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              border: '1px solid #4a4a7c',
            }}
          >
            {data.isReserved ? 'RESERVED (SC/ST)' : 'GENERAL'}
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 20px' }}>
        {/* Assembly name */}
        <div style={{ borderLeft: '4px solid #7c7cac', paddingLeft: 14, marginBottom: 16 }}>
          <h2
            style={{ fontSize: 30, fontWeight: 900, color: '#e8e8ff', margin: 0, lineHeight: 1.1 }}
          >
            {data.name}
          </h2>
          <p style={{ fontSize: 14, fontWeight: 500, color: '#6a6a9a', margin: '4px 0 0 0' }}>
            {cleanName(data.districtName)} District, {data.stateName}
          </p>
        </div>

        {/* Party face-off in steel panels */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#6a6a9a',
            textTransform: 'uppercase',
            letterSpacing: 2,
            margin: '0 0 12px 0',
          }}
        >
          {`MOST WINNING PARTIES (${stats.historyYearRange})`}
        </p>

        {party1 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 14,
            }}
          >
            <div
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
            >
              <div
                style={{
                  border: '3px solid #7c7cac',
                  borderRadius: 44,
                  padding: 2,
                  background: 'linear-gradient(135deg, #3a3a5c, #2a2a4a)',
                }}
              >
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={72}
                  borderColor="#1a1a2e"
                  borderWidth={2}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <PartyLogo party={party1.name} size={26} />
                <span style={{ fontSize: 17, fontWeight: 700, color: '#e8e8ff' }}>
                  {party1.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#bcbcec',
                  lineHeight: 1,
                  marginTop: 2,
                }}
              >
                {party1.wins}
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#6a6a9a' }}>wins</span>
            </div>

            {/* Only one party may have won in the history window */}
            {party2 && (
              <>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    margin: '0 8px',
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      background: 'linear-gradient(135deg, #3a3a5c, #2a2a4a)',
                      border: '2px solid #5a5a8c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 900, color: '#bcbcec' }}>VS</span>
                  </div>
                  {winDiff > 0 && (
                    <span style={{ fontSize: 13, fontWeight: 800, color: '#bcbcec', marginTop: 4 }}>
                      +{winDiff}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      border: '3px solid #4a4a7c',
                      borderRadius: 44,
                      padding: 2,
                      background: 'linear-gradient(135deg, #3a3a5c, #2a2a4a)',
                    }}
                  >
                    <LeaderCircle
                      party={party2.name}
                      stateCode={data.stateCode ?? 'TN'}
                      size={72}
                      borderColor="#1a1a2e"
                      borderWidth={2}
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                    <PartyLogo party={party2.name} size={26} />
                    <span style={{ fontSize: 17, fontWeight: 700, color: '#9a9acc' }}>
                      {party2.name}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 44,
                      fontWeight: 900,
                      color: '#6a6a9a',
                      lineHeight: 1,
                      marginTop: 2,
                    }}
                  >
                    {party2.wins}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#4a4a7c' }}>wins</span>
                </div>
              </>
            )}
          </div>
        )}

        {/* Blocs with donut chart */}
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
          <DonutChart
            size={100}
            strokeWidth={16}
            dark
            // A zero-length segment still renders as a dot because of round line caps
            segments={[
              { value: dmkBlocWins, color: '#ef4444' },
              { value: aiadmkBlocWins, color: '#22c55e' },
            ].filter((seg) => seg.value > 0)}
            centerLabel={`${dmkBlocWins + aiadmkBlocWins}`}
            centerSub="total"
          />
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <div
                  style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#ef4444' }}
                />
                <span style={{ fontSize: 14, fontWeight: 700, color: '#fca5a5' }}>DMK Bloc</span>
                <span
                  style={{ fontSize: 22, fontWeight: 900, color: '#ef4444', marginLeft: 'auto' }}
                >
                  {dmkBlocWins}
                </span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: '#9a9acc', paddingLeft: 16 }}>
                {formatBreakdown(dmkBlocBreakdown)}
              </span>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <div
                  style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#22c55e' }}
                />
                <span style={{ fontSize: 14, fontWeight: 700, color: '#86efac' }}>AIADMK Bloc</span>
                <span
                  style={{ fontSize: 22, fontWeight: 900, color: '#22c55e', marginLeft: 'auto' }}
                >
                  {aiadmkBlocWins}
                </span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: '#9a9acc', paddingLeft: 16 }}>
                {formatBreakdown(aiadmkBlocBreakdown)}
              </span>
            </div>
          </div>
        </div>

        {/* Caste with bar chart */}
        {data.topCastes.length > 0 && (
          <div style={{ paddingTop: 12, borderTop: '1px solid #2a2a4a' }}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#6a6a9a',
                textTransform: 'uppercase',
                letterSpacing: 2,
                textAlign: 'center',
                margin: '0 0 8px 0',
              }}
            >
              KEY DEMOGRAPHICS (EST.)
            </p>
            <MiniBarChart
              dark
              bars={data.topCastes.map((c, i) => ({
                label: c.name,
                value: c.percentage,
                color: CASTE_COLORS[i],
              }))}
              height={70}
            />
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          background: 'linear-gradient(90deg, #2a2a4a, #1a1a2e)',
          padding: '12px 20px',
          borderTop: '1px solid #3a3a5c',
        }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
