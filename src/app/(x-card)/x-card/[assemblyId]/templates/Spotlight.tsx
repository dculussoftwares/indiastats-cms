/* eslint-disable @next/next/no-img-element */
import {
  CardData,
  Stats,
  cardBase,
  Logo,
  Badge,
  cleanName,
  DonutChart,
  getLeaderImage,
  PartyLogo,
  LeaderCircle,
  BlocSection,
  SemiCircleGauge,
  CASTE_COLORS,
  VoterStats,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 18: SPOTLIGHT (Big leader focus, radial stats)
// ═══════════════════════════════════════════════════════════════
export function Spotlight({ data, stats }: { data: CardData; stats: Stats }) {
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
      {/* Title bar */}
      <div
        style={{
          background: 'linear-gradient(90deg, #dc2626, #991b1b)',
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Logo light />
        <Badge isReserved={data.isReserved} variant="dark" />
      </div>

      <div style={{ padding: '14px 20px' }}>
        <h2
          style={{
            fontSize: 30,
            fontWeight: 900,
            color: '#f8fafc',
            margin: '0 0 2px 0',
            lineHeight: 1,
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#475569', margin: '0 0 16px 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>

        {/* Big leader spotlight with donut around it */}
        {party1 && party2 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16 }}>
            {/* Party 1 with donut ring */}
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <DonutChart
                size={110}
                strokeWidth={8}
                dark
                segments={[
                  { value: party1.wins, color: '#ef4444' },
                  { value: party2.wins, color: '#374151' },
                ]}
              />
              <div
                style={{
                  position: 'absolute',
                  width: 76,
                  height: 76,
                  borderRadius: 38,
                  overflow: 'hidden',
                  backgroundColor: '#374151',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {getLeaderImage(party1.name, data.stateCode ?? 'TN') ? (
                  <img
                    src={getLeaderImage(party1.name, data.stateCode ?? 'TN')!}
                    alt=""
                    style={{ width: 76, height: 76, objectFit: 'cover' }}
                  />
                ) : (
                  <span style={{ fontSize: 30, fontWeight: 900, color: '#ef4444' }}>
                    {party1.name.charAt(0)}
                  </span>
                )}
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <PartyLogo party={party1.name} size={26} />
                <span style={{ fontSize: 20, fontWeight: 800, color: '#f8fafc' }}>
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
              <span style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>
                {`wins since ${data.historyStartYear}`}
              </span>
            </div>

            <div style={{ width: 1, height: 80, backgroundColor: '#1e293b' }} />

            {/* Party 2 compact */}
            <div style={{ textAlign: 'center' }}>
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={56}
                borderColor="#64748b"
                borderWidth={2}
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 6,
                  justifyContent: 'center',
                }}
              >
                <PartyLogo party={party2.name} size={18} />
                <span style={{ fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>
                  {party2.name}
                </span>
              </div>
              <span style={{ fontSize: 30, fontWeight: 900, color: '#94a3b8', lineHeight: 1 }}>
                {party2.wins}
              </span>
              {winDiff > 0 && (
                <div style={{ fontSize: 12, fontWeight: 800, color: '#ef4444', marginTop: 2 }}>
                  -{winDiff}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Blocs */}
        <BlocSection
          dmkWins={dmkBlocWins}
          aiadmkWins={aiadmkBlocWins}
          dmkBreakdown={dmkBlocBreakdown}
          aiadmkBreakdown={aiadmkBlocBreakdown}
          variant="dark"
        />

        {/* Demographics with gauges */}
        {data.topCastes.length > 0 && (
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid #1e293b',
              display: 'flex',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            {data.topCastes.map((c, i) => (
              <SemiCircleGauge
                key={i}
                value={c.percentage}
                max={50}
                color={CASTE_COLORS[i]}
                label={c.name}
                size={90}
                dark
              />
            ))}
          </div>
        )}
      </div>

      {/* Voter footer */}
      <div
        style={{ backgroundColor: '#0f172a', padding: '12px 20px', borderTop: '1px solid #1e293b' }}
      >
        <VoterStats voters={data.voters} voterGrowth={voterGrowth} variant="inline" />
      </div>
    </div>
  )
}
