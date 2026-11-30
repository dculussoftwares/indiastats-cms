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
// TEMPLATE 3: FULL DARK (Premium dark, bright accents)
// ═══════════════════════════════════════════════════════════════
export function FullDark({ data, stats }: { data: CardData; stats: Stats }) {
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
        backgroundColor: '#0f172a',
        borderRadius: 12,
        border: '1px solid #1e293b',
      }}
    >
      {/* Gradient top bar */}
      <div
        style={{
          height: 5,
          background: 'linear-gradient(90deg, #dc2626 0%, #f59e0b 50%, #22c55e 100%)',
        }}
      />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 20px',
          borderBottom: '1px solid #1e293b',
        }}
      >
        <Logo light />
        <Badge isReserved={data.isReserved} variant="dark" />
      </div>

      <div style={{ padding: '14px 20px' }}>
        {/* Assembly name */}
        <div style={{ borderLeft: '5px solid #dc2626', paddingLeft: 14, marginBottom: 18 }}>
          <h2
            style={{ fontSize: 30, fontWeight: 800, color: '#f8fafc', margin: 0, lineHeight: 1.1 }}
          >
            {data.name}
          </h2>
          <p style={{ fontSize: 15, fontWeight: 500, color: '#64748b', margin: '4px 0 0 0' }}>
            {cleanName(data.districtName)} District, {data.stateName}
          </p>
        </div>

        {/* Party face-off */}
        <p
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#64748b',
            textTransform: 'uppercase',
            letterSpacing: 2,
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
            <div
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
            >
              <div style={{ boxShadow: '0 0 24px rgba(239,68,68,0.5)', borderRadius: 44 }}>
                <LeaderCircle
                  party={party1.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={80}
                  borderColor="#ef4444"
                  borderWidth={4}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <PartyLogo party={party1.name} size={28} />
                <span style={{ fontSize: 18, fontWeight: 700, color: '#ffffff' }}>
                  {party1.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#ef4444',
                  lineHeight: 1,
                  marginTop: 2,
                }}
              >
                {party1.wins}
              </span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>wins</span>
            </div>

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
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: '#1e293b',
                  border: '2px solid #334155',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 800, color: '#e2e8f0' }}>VS</span>
              </div>
              {winDiff > 0 && (
                <span style={{ fontSize: 14, fontWeight: 800, color: '#ef4444', marginTop: 4 }}>
                  +{winDiff}
                </span>
              )}
            </div>

            <div
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
            >
              <div style={{ boxShadow: '0 0 16px rgba(148,163,184,0.3)', borderRadius: 44 }}>
                <LeaderCircle
                  party={party2.name}
                  stateCode={data.stateCode ?? 'TN'}
                  size={80}
                  borderColor="#64748b"
                  borderWidth={4}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <PartyLogo party={party2.name} size={28} />
                <span style={{ fontSize: 18, fontWeight: 700, color: '#94a3b8' }}>
                  {party2.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#94a3b8',
                  lineHeight: 1,
                  marginTop: 2,
                }}
              >
                {party2.wins}
              </span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>wins</span>
            </div>
          </div>
        )}

        {/* Bloc pills */}
        <BlocSection
          dmkWins={dmkBlocWins}
          aiadmkWins={aiadmkBlocWins}
          dmkBreakdown={dmkBlocBreakdown}
          aiadmkBreakdown={aiadmkBlocBreakdown}
          variant="dark"
        />

        {/* Caste demographics */}
        {data.topCastes.length > 0 && (
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid #1e293b' }}>
            <p
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#64748b',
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

      {/* Bottom ticker */}
      <div
        style={{ backgroundColor: '#1e293b', padding: '12px 20px', borderTop: '1px solid #334155' }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
