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
// TEMPLATE 5: SCOREBOARD (Sports-style, bold numbers)
// ═══════════════════════════════════════════════════════════════
export function Scoreboard({ data, stats }: { data: CardData; stats: Stats }) {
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
      style={{ ...cardBase, backgroundColor: '#111827', borderRadius: 12, overflow: 'hidden' }}
    >
      {/* Score header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #991b1b 0%, #dc2626 100%)',
          padding: '14px 20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <Logo light />
          <Badge isReserved={data.isReserved} variant="dark" />
        </div>
        <h2
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            lineHeight: 1.1,
            textTransform: 'uppercase',
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#fecaca', margin: '2px 0 0 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>
      </div>

      {/* Score display */}
      {party1 && party2 && (
        <div style={{ display: 'flex', alignItems: 'stretch', borderBottom: '1px solid #1e293b' }}>
          {/* Party 1 score */}
          <div
            style={{
              flex: 1,
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: '#1e293b',
            }}
          >
            <LeaderCircle
              party={party1.name}
              stateCode={data.stateCode ?? 'TN'}
              size={64}
              borderColor="#ef4444"
              borderWidth={3}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <PartyLogo party={party1.name} size={22} />
                <span style={{ fontSize: 16, fontWeight: 700, color: '#ffffff' }}>
                  {party1.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#ef4444',
                  lineHeight: 1,
                  display: 'block',
                }}
              >
                {party1.wins}
              </span>
            </div>
          </div>

          {/* VS center */}
          <div
            style={{
              width: 56,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#0f172a',
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 900, color: '#475569' }}>VS</span>
            {winDiff > 0 && (
              <span style={{ fontSize: 14, fontWeight: 800, color: '#ef4444', marginTop: 2 }}>
                +{winDiff}
              </span>
            )}
          </div>

          {/* Party 2 score */}
          <div
            style={{
              flex: 1,
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: '#1e293b',
              flexDirection: 'row-reverse',
            }}
          >
            <LeaderCircle
              party={party2.name}
              stateCode={data.stateCode ?? 'TN'}
              size={64}
              borderColor="#64748b"
              borderWidth={3}
            />
            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  justifyContent: 'flex-end',
                }}
              >
                <span style={{ fontSize: 16, fontWeight: 700, color: '#94a3b8' }}>
                  {party2.name}
                </span>
                <PartyLogo party={party2.name} size={22} />
              </div>
              <span
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#94a3b8',
                  lineHeight: 1,
                  display: 'block',
                }}
              >
                {party2.wins}
              </span>
            </div>
          </div>
        </div>
      )}

      <div style={{ padding: '0 20px' }}>
        {/* Label */}
        <p
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#475569',
            textTransform: 'uppercase',
            letterSpacing: 2,
            textAlign: 'center',
            margin: '12px 0',
          }}
        >
          {`WINS SINCE ${data.historyStartYear}`}
        </p>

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
                fontSize: 12,
                fontWeight: 700,
                color: '#475569',
                textTransform: 'uppercase',
                letterSpacing: 2,
                textAlign: 'center',
                margin: '0 0 10px 0',
              }}
            >
              KEY DEMOGRAPHICS (EST.)
            </p>
            <CasteSection castes={data.topCastes} variant="dark" />
          </div>
        )}
      </div>

      {/* Bottom voter bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          padding: '12px 20px',
          marginTop: 14,
          borderTop: '1px solid #1e293b',
        }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
