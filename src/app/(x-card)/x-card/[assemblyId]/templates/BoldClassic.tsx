import {
  CardData,
  Stats,
  cardBase,
  Logo,
  Badge,
  cleanName,
  LeaderCircle,
  PartyLogo,
  BlocSection,
  CasteSection,
  VoterStats,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 1: BOLD CLASSIC (White bg, high contrast, clean)
// ═══════════════════════════════════════════════════════════════
export function BoldClassic({ data, stats }: { data: CardData; stats: Stats }) {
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
      }}
    >
      <div style={{ height: 6, backgroundColor: '#dc2626' }} />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 20px',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <Logo />
        <Badge isReserved={data.isReserved} />
      </div>

      <div style={{ padding: '16px 20px' }}>
        {/* Assembly name */}
        <div style={{ borderLeft: '5px solid #dc2626', paddingLeft: 14, marginBottom: 18 }}>
          <h2
            style={{ fontSize: 32, fontWeight: 800, color: '#111827', margin: 0, lineHeight: 1.1 }}
          >
            {data.name}
          </h2>
          <p style={{ fontSize: 16, fontWeight: 500, color: '#6b7280', margin: '4px 0 0 0' }}>
            {cleanName(data.districtName)} District, {data.stateName}
          </p>
        </div>

        {/* Dark panel - Party face-off */}
        <div
          style={{
            backgroundColor: '#111827',
            borderRadius: 14,
            padding: '16px 20px',
            marginBottom: 14,
          }}
        >
          <p
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#9ca3af',
              textTransform: 'uppercase',
              letterSpacing: 2,
              textAlign: 'center',
              margin: '0 0 14px 0',
            }}
          >
            {`MOST WINNING PARTIES (${stats.historyYearRange})`}
          </p>

          {party1 && party2 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              {/* Party 1 */}
              <div
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
              >
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={80}
                  borderColor="#ef4444"
                  borderWidth={4}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                  <PartyLogo party={party1.name} size={28} />
                  <span style={{ fontSize: 18, fontWeight: 700, color: '#ffffff' }}>
                    {party1.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    color: '#ef4444',
                    lineHeight: 1,
                    marginTop: 4,
                  }}
                >
                  {party1.wins}
                </span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#9ca3af' }}>wins</span>
              </div>

              {/* VS */}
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
                    backgroundColor: '#374151',
                    border: '2px solid #4b5563',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 800, color: '#ffffff' }}>VS</span>
                </div>
                {winDiff > 0 && (
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#ef4444', marginTop: 4 }}>
                    +{winDiff}
                  </span>
                )}
              </div>

              {/* Party 2 */}
              <div
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
              >
                <LeaderCircle
                  party={party2.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={80}
                  borderColor="#6b7280"
                  borderWidth={4}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                  <PartyLogo party={party2.name} size={28} />
                  <span style={{ fontSize: 18, fontWeight: 700, color: '#d1d5db' }}>
                    {party2.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    color: '#d1d5db',
                    lineHeight: 1,
                    marginTop: 4,
                  }}
                >
                  {party2.wins}
                </span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#9ca3af' }}>wins</span>
              </div>
            </div>
          )}

          {/* Bloc pills */}
          <div style={{ borderTop: '1px solid #374151', paddingTop: 14 }}>
            <BlocSection
              dmkWins={dmkBlocWins}
              aiadmkWins={aiadmkBlocWins}
              dmkBreakdown={dmkBlocBreakdown}
              aiadmkBreakdown={aiadmkBlocBreakdown}
              variant="dark"
            />
          </div>

          {/* Caste demographics */}
          {data.topCastes.length > 0 && (
            <div style={{ borderTop: '1px solid #374151', paddingTop: 14, marginTop: 14 }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#9ca3af',
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                  textAlign: 'center',
                  margin: '0 0 12px 0',
                }}
              >
                KEY DEMOGRAPHICS (EST.)
              </p>
              <CasteSection castes={data.topCastes} variant="dark" />
            </div>
          )}
        </div>

        {/* Voter stats */}
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="light" />
      </div>
    </div>
  )
}
