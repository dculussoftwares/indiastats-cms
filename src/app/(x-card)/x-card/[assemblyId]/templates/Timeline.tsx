import { identifyBloc } from '@/utilities/blocs'
import {
  CardData,
  Stats,
  cardBase,
  Logo,
  cleanName,
  Badge,
  PartyLogo,
  LeaderCircle,
  BlocSection,
  CASTE_COLORS,
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 25: TIMELINE (Year-by-year election timeline)
// ═══════════════════════════════════════════════════════════════
export function Timeline({ data, stats }: { data: CardData; stats: Stats }) {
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

  const getBlocColor = (party: string, year: number) => {
    const bloc = identifyBloc(party, year, data.stateCode || 'TN', data.allianceData)
    return bloc === 'dmk' ? '#dc2626' : bloc === 'aiadmk' ? '#16a34a' : '#64748b'
  }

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
            <div style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>
              {data.name}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>
              {cleanName(data.districtName)} District, TN
            </div>
          </div>
          <Badge isReserved={data.isReserved} />
        </div>

        {/* Timeline */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: '#dc2626',
            textTransform: 'uppercase',
            letterSpacing: 3,
            margin: '0 0 10px 0',
          }}
        >
          {`ELECTION TIMELINE (${stats.historyYearRange})`}
        </p>

        <div style={{ position: 'relative', marginBottom: 14 }}>
          {/* Timeline line */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              right: 14,
              height: 3,
              backgroundColor: '#e2e8f0',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
            {elections.map((e, i) => {
              const color = getBlocColor(e.winnerParty, e.year)
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    zIndex: 1,
                  }}
                >
                  {/* Dot with party logo */}
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      backgroundColor: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `3px solid ${color}`,
                      boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
                      overflow: 'hidden',
                    }}
                  >
                    <PartyLogo party={e.winnerParty} size={22} />
                  </div>
                  {/* Year */}
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#64748b', marginTop: 4 }}>
                    {e.year}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#dc2626' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#dc2626' }}>DMK Bloc</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#16a34a' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>AIADMK Bloc</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#64748b' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>Other</span>
            </div>
          </div>
        </div>

        {/* Party face-off — centered symmetrical */}
        {party1 && party2 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f8fafc',
              borderRadius: 10,
              padding: '10px 14px',
              marginBottom: 12,
              border: '1px solid #e2e8f0',
            }}
          >
            {/* Left side — Party 1 */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 8,
              }}
            >
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={48}
                borderColor="#dc2626"
                borderWidth={3}
              />
              <PartyLogo party={party1.name} size={24} />
              <span style={{ fontSize: 30, fontWeight: 900, color: '#dc2626' }}>{party1.wins}</span>
            </div>

            {/* Center — VS badge */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                margin: '0 12px',
              }}
            >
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
              {winDiff > 0 && (
                <span style={{ fontSize: 11, fontWeight: 800, color: '#dc2626', marginTop: 2 }}>
                  +{winDiff}
                </span>
              )}
            </div>

            {/* Right side — Party 2 */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 8,
              }}
            >
              <span style={{ fontSize: 30, fontWeight: 900, color: '#94a3b8' }}>{party2.wins}</span>
              <PartyLogo party={party2.name} size={24} />
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={48}
                borderColor="#94a3b8"
                borderWidth={3}
              />
            </div>
          </div>
        )}

        {/* Blocs */}
        <BlocSection
          dmkWins={dmkBlocWins}
          aiadmkWins={aiadmkBlocWins}
          dmkBreakdown={dmkBlocBreakdown}
          aiadmkBreakdown={aiadmkBlocBreakdown}
          variant="colored"
        />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            marginTop: 12,
            paddingTop: 12,
            borderTop: '2px solid #f1f5f9',
            alignItems: 'center',
          }}
        >
          {data.topCastes.map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <div
                style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: CASTE_COLORS[i] }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{c.name}</span>
              <span style={{ fontSize: 15, fontWeight: 800, color: CASTE_COLORS[i] }}>
                {c.percentage}%
              </span>
            </div>
          ))}
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 18, fontWeight: 900, color: '#111827' }}>
            {data.voters ? formatNum(data.voters.total) : 'N/A'}
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>voters</span>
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
      </div>
    </div>
  )
}
