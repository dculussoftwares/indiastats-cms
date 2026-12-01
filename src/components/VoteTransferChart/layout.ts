export interface Candidate {
  name: string
  party: string
  votes: number
}

export interface ElectionYear {
  year: number
  totalVoters: number
  votesPolled: number
  candidates: Candidate[]
}

export type NodeKind = 'party' | 'nota' | 'others' | 'nonVoters'

export interface AlluvialNode {
  key: string
  party: string
  votes: number
  color: string
  kind: NodeKind
  y: number
  h: number
}

export interface Ribbon {
  key: string
  party: string
  color: string
  path: string
  lVotes: number
  rVotes: number
}

export interface VoteTransferLayout {
  prev: ElectionYear
  recent: ElectionYear
  leftNodes: AlluvialNode[]
  rightNodes: AlluvialNode[]
  ribbons: Ribbon[]
  legend: { party: string; color: string }[]
}

export const SVG_W = 500
export const SVG_H = 380
export const COL_W = 56
const BLOCK_GAP = 3
const MARGIN_Y = 12
const TOP_N = 3

export const NOTA_LABEL = 'NOTA'
export const OTHERS_LABEL = 'Others'
export const NON_VOTERS_LABEL = 'Non-voters'
const NOTA_COLOR = '#6b7280'
const OTHERS_COLOR = '#9e9e9e'
const NON_VOTERS_COLOR = '#e5e7eb'
const UNKNOWN_PARTY_COLOR = '#607d8b'
const FALLBACK_COLORS = ['#1976d2', '#0288d1', '#c2185b', '#ffa000', '#455a64', '#558b2f']

export function isIndependent(party: string): boolean {
  return /^(IND|INDEPENDENT)$/i.test(party.trim())
}

export function isNota(party: string): boolean {
  return /^(NOTA|NONE OF THE ABOVE)$/i.test(party.trim())
}

function sortedContestants(election: ElectionYear): Candidate[] {
  return election.candidates.filter((c) => !isNota(c.party)).sort((a, b) => b.votes - a.votes)
}

/** Uses the configured party colour, else a colour derived from the party name so it is stable across years. */
export function makeGetColor(configColor: (party: string) => string) {
  return (party: string): string => {
    const color = configColor(party)
    if (color !== UNKNOWN_PARTY_COLOR) return color
    let hash = 0
    for (const ch of party) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
    return FALLBACK_COLORS[hash % FALLBACK_COLORS.length]
  }
}

export function truncateLabel(text: string, maxChars: number): string {
  return text.length > maxChars ? `${text.slice(0, maxChars - 1)}…` : text
}

/**
 * Top N candidates, plus any party that made the other year's top N, so a party
 * moving into or out of the top N still gets a ribbon. Independents are never
 * pulled in: different independents are unrelated candidates.
 */
function pickCandidates(election: ElectionYear, otherTopParties: Set<string>): Candidate[] {
  const sorted = sortedContestants(election)
  const picked = sorted.slice(0, TOP_N)
  const shown = new Set(picked.map((c) => c.party))
  for (const c of sorted.slice(TOP_N)) {
    if (otherTopParties.has(c.party) && !shown.has(c.party) && !isIndependent(c.party)) {
      picked.push(c)
      shown.add(c.party)
    }
  }
  return picked
}

type NodeItem = Omit<AlluvialNode, 'y' | 'h'>

function buildItems(
  election: ElectionYear,
  picked: Candidate[],
  side: 'l' | 'r',
  getColor: (party: string) => string,
): NodeItem[] {
  const notaVotes = election.candidates
    .filter((c) => isNota(c.party))
    .reduce((s, c) => s + c.votes, 0)
  const pickedSum = picked.reduce((s, c) => s + c.votes, 0)
  // without votes polled, "others" and "non-voters" cannot be known, so neither is drawn
  const polled = election.votesPolled || 0
  const othersVotes = Math.max(0, polled - pickedSum - notaVotes)
  const nonVoters = polled > 0 ? Math.max(0, (election.totalVoters || 0) - polled) : 0

  return [
    ...picked.map((c, i) => ({
      key: `${side}-${i}-${c.party}`,
      party: c.party,
      votes: c.votes,
      color: getColor(c.party),
      kind: 'party' as const,
    })),
    ...(notaVotes > 0
      ? [
          {
            key: `${side}-nota`,
            party: NOTA_LABEL,
            votes: notaVotes,
            color: NOTA_COLOR,
            kind: 'nota' as const,
          },
        ]
      : []),
    ...(othersVotes > 0
      ? [
          {
            key: `${side}-others`,
            party: OTHERS_LABEL,
            votes: othersVotes,
            color: OTHERS_COLOR,
            kind: 'others' as const,
          },
        ]
      : []),
    ...(nonVoters > 0
      ? [
          {
            key: `${side}-non-voters`,
            party: NON_VOTERS_LABEL,
            votes: nonVoters,
            color: NON_VOTERS_COLOR,
            kind: 'nonVoters' as const,
          },
        ]
      : []),
  ]
}

function positionItems(items: NodeItem[], baseline: number, usableH: number): AlluvialNode[] {
  let y = MARGIN_Y
  return items.map((item) => {
    const h = Math.max((item.votes / baseline) * usableH, 1)
    const node = { ...item, y, h }
    y += h + BLOCK_GAP
    return node
  })
}

function ribbonPath(ly1: number, ly2: number, ry1: number, ry2: number): string {
  const lx = COL_W
  const rx = SVG_W - COL_W
  const midX = (lx + rx) / 2
  return [
    `M ${lx} ${ly1}`,
    `C ${midX} ${ly1} ${midX} ${ry1} ${rx} ${ry1}`,
    `L ${rx} ${ry2}`,
    `C ${midX} ${ry2} ${midX} ${ly2} ${lx} ${ly2}`,
    'Z',
  ].join(' ')
}

function groupPartyNodes(nodes: AlluvialNode[]): Map<string, AlluvialNode[]> {
  const groups = new Map<string, AlluvialNode[]>()
  for (const n of nodes) {
    if (n.kind !== 'party' || isIndependent(n.party)) continue
    groups.set(n.party, [...(groups.get(n.party) ?? []), n])
  }
  return groups
}

export function buildVoteTransferLayout(
  electionHistory: ElectionYear[],
  getColor: (party: string) => string,
): VoteTransferLayout | null {
  const sorted = [...electionHistory].sort((a, b) => b.year - a.year)
  if (sorted.length < 2) return null

  const recent = sorted[0]
  const prev = sorted[1]

  // Some assemblies (e.g. UP) have no electors data; fall back to votes polled so blocks scale sensibly
  const baseline = Math.max(
    recent.totalVoters || recent.votesPolled || 0,
    prev.totalVoters || prev.votesPolled || 0,
    1,
  )

  const topParties = (e: ElectionYear) =>
    new Set(
      sortedContestants(e)
        .slice(0, TOP_N)
        .map((c) => c.party),
    )

  const leftItems = buildItems(prev, pickCandidates(prev, topParties(recent)), 'l', getColor)
  const rightItems = buildItems(recent, pickCandidates(recent, topParties(prev)), 'r', getColor)

  // Both columns share one scale; reserve room for the gaps of the taller column
  const maxBlocks = Math.max(leftItems.length, rightItems.length)
  const usableH = SVG_H - MARGIN_Y * 2 - BLOCK_GAP * Math.max(maxBlocks - 1, 0)
  const leftNodes = positionItems(leftItems, baseline, usableH)
  const rightNodes = positionItems(rightItems, baseline, usableH)

  // Pair same-party blocks in vote order (a party can appear twice, e.g. a split faction)
  const leftGroups = groupPartyNodes(leftNodes)
  const ribbons: Ribbon[] = []
  for (const [party, rNodes] of groupPartyNodes(rightNodes)) {
    const lNodes = leftGroups.get(party) ?? []
    rNodes.forEach((r, i) => {
      const l = lNodes[i]
      if (!l) return
      ribbons.push({
        key: `${l.key}->${r.key}`,
        party,
        color: r.color,
        path: ribbonPath(l.y, l.y + l.h, r.y, r.y + r.h),
        lVotes: l.votes,
        rVotes: r.votes,
      })
    })
  }

  const legendMap = new Map<string, string>()
  for (const n of [...leftNodes, ...rightNodes]) {
    if (!legendMap.has(n.party)) legendMap.set(n.party, n.color)
  }

  return {
    prev,
    recent,
    leftNodes,
    rightNodes,
    ribbons,
    legend: Array.from(legendMap, ([party, color]) => ({ party, color })),
  }
}
