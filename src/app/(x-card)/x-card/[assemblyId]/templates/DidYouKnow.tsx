import {
  CardData,
  Stats,
  cardBase,
  Logo,
  LeaderCircle,
  DonutChart,
  formatBreakdown,
  formatNum,
  CASTE_COLORS,
  cleanName,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 22: DID YOU KNOW (Trivia/fact card, curiosity hook)
// ═══════════════════════════════════════════════════════════════
export function DidYouKnow({ data, stats }: { data: CardData; stats: Stats }) {
  const { party1, dmkBlocWins, aiadmkBlocWins, dmkBlocBreakdown, voterGrowth, elections } = stats
  const streakParty = elections.length > 0 ? elections[elections.length - 1].winnerParty : ''
  let streak = 0
  for (let i = elections.length - 1; i >= 0; i--) {
    if (elections[i].winnerParty === streakParty) streak++
    else break
  }
  const dominance = party1 ? Math.round((party1.wins / elections.length) * 100) : 0

  return (
    <div
      data-card
      style={{
        ...cardBase,
        backgroundColor: '#fffbeb',
        borderRadius: 16,
        overflow: 'hidden',
        border: '2px solid #f59e0b',
      }}
    >
      {/* Question mark header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 900, color: '#d97706' }}>?</span>
        </div>
        <div>
          <p
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: 3,
              margin: 0,
            }}
          >
            DID YOU KNOW
          </p>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#fef3c7', margin: '2px 0 0 0' }}>
            Facts about {data.name}
          </p>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <Logo light />
        </div>
      </div>

      <div style={{ padding: '18px 24px' }}>
        {/* Fact cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {/* Fact 1: Dominance */}
          {party1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#ffffff',
                borderRadius: 12,
                padding: '12px 16px',
                border: '1px solid #fde68a',
              }}
            >
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={56}
                borderColor="#d97706"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 15, fontWeight: 800, color: '#111827', display: 'block' }}>
                  {party1.name} has won{' '}
                  <span style={{ color: '#d97706', fontSize: 22 }}>{dominance}%</span> of all
                  elections
                </span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>
                  {`${party1.wins} out of ${elections.length} elections since ${data.historyStartYear}`}
                </span>
              </div>
            </div>
          )}

          {/* Fact 2: Streak */}
          {streak > 1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#ffffff',
                borderRadius: 12,
                padding: '12px 16px',
                border: '1px solid #fde68a',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: '#fef3c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 900, color: '#d97706' }}>{streak}</span>
              </div>
              <div>
                <span style={{ fontSize: 15, fontWeight: 800, color: '#111827', display: 'block' }}>
                  {streakParty} is on a{' '}
                  <span style={{ color: '#dc2626' }}>{streak}-election winning streak</span>!
                </span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>
                  Consecutive wins in the last {streak} elections
                </span>
              </div>
            </div>
          )}

          {/* Fact 3: Bloc battle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: '#ffffff',
              borderRadius: 12,
              padding: '12px 16px',
              border: '1px solid #fde68a',
            }}
          >
            <DonutChart
              size={56}
              strokeWidth={10}
              segments={[
                { value: dmkBlocWins, color: '#dc2626' },
                { value: aiadmkBlocWins, color: '#16a34a' },
              ]}
            />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: '#111827', display: 'block' }}>
                {dmkBlocWins > aiadmkBlocWins ? 'DMK' : 'AIADMK'} bloc leads{' '}
                <span style={{ color: '#dc2626' }}>{Math.abs(dmkBlocWins - aiadmkBlocWins)}</span>{' '}
                wins ahead!
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>
                DMK: {dmkBlocWins} vs AIADMK: {aiadmkBlocWins} ({formatBreakdown(dmkBlocBreakdown)})
              </span>
            </div>
          </div>

          {/* Fact 4: Voter growth */}
          {voterGrowth !== null && data.voters && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#ffffff',
                borderRadius: 12,
                padding: '12px 16px',
                border: '1px solid #fde68a',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: voterGrowth > 0 ? '#d1fae5' : '#fee2e2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 900,
                    color: voterGrowth > 0 ? '#059669' : '#dc2626',
                  }}
                >
                  {voterGrowth > 0 ? '+' : ''}
                  {voterGrowth.toFixed(0)}%
                </span>
              </div>
              <div>
                <span style={{ fontSize: 15, fontWeight: 800, color: '#111827', display: 'block' }}>
                  Voter count {voterGrowth > 0 ? 'surged' : 'dropped'} to{' '}
                  <span style={{ color: '#d97706' }}>{formatNum(data.voters.total)}</span>
                </span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>
                  {formatNum(data.voters.male)} Male, {formatNum(data.voters.female)} Female
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Caste row */}
        {data.topCastes.length > 0 && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 20,
              paddingTop: 12,
              borderTop: '2px solid #fde68a',
            }}
          >
            {data.topCastes.map((c, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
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
                <span style={{ fontSize: 12, fontWeight: 600, color: '#92400e' }}>{c.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          backgroundColor: '#fef3c7',
          padding: '8px 24px',
          textAlign: 'center',
          borderTop: '1px solid #fde68a',
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 700, color: '#92400e' }}>
          Source: IndiaStats.org | {cleanName(data.districtName)} District, {data.stateName}
        </span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#d97706', marginLeft: 8 }}>
          {data.isReserved ? 'Reserved (SC/ST)' : 'General'}
        </span>
      </div>
    </div>
  )
}
