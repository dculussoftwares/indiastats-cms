'use client'
import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { useStateConfig } from '@/components/providers/StateProvider'
import { getPartyColor as getConfigPartyColor } from '@/lib/partyColors'
import { formatNumber } from '@/utilities/formatNumber'
import {
  COL_W,
  NON_VOTERS_LABEL,
  SVG_H,
  SVG_W,
  buildVoteTransferLayout,
  makeGetColor,
  truncateLabel,
  type AlluvialNode,
  type ElectionYear,
  type Ribbon,
} from './layout'

interface TooltipState {
  x: number
  y: number
  party: string
  votes: number
  /** null when votes polled is unknown */
  pct: number | null
  color: string
  year: number
  prevVotes?: number
  prevYear?: number
}

interface VoteTransferChartProps {
  electionHistory: ElectionYear[]
}

type Point = { x: number; y: number }

const BLOCK_LABEL_CHARS = 9
const TOOLTIP_LABEL_CHARS = 18
const TT_W = 140

function AlluvialColumn({
  nodes,
  x,
  year,
  polled,
  toSvgPoint,
  onShow,
  onHide,
}: {
  nodes: AlluvialNode[]
  x: number
  year: number
  polled: number
  toSvgPoint: (clientX: number, clientY: number) => Point
  onShow: (pos: Point, tooltip: Omit<TooltipState, 'x' | 'y'>, autoHide?: boolean) => void
  onHide: () => void
}) {
  return (
    <>
      {nodes.map((node) => {
        const tooltip = {
          party: node.party,
          votes: node.votes,
          pct: polled > 0 ? (node.votes / polled) * 100 : null,
          color: node.color,
          year,
        }
        const textColor = node.party === NON_VOTERS_LABEL ? '#6b7280' : 'white'
        return (
          <g
            key={node.key}
            style={{ cursor: 'pointer' }}
            onMouseMove={(e) => onShow(toSvgPoint(e.clientX, e.clientY), tooltip)}
            onMouseLeave={onHide}
            onTouchEnd={(e) => {
              e.stopPropagation()
              const t = e.changedTouches[0]
              onShow(toSvgPoint(t.clientX, t.clientY), tooltip, true)
            }}
          >
            <rect x={x} y={node.y} width={COL_W} height={node.h} fill={node.color} rx={2} />
            {node.h >= 16 && (
              <text
                x={x + COL_W / 2}
                y={node.y + node.h / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={9}
                fontWeight="700"
                fill={textColor}
                className="select-none"
              >
                {truncateLabel(node.party, BLOCK_LABEL_CHARS)}
              </text>
            )}
            {node.h >= 10 && (
              <text
                x={x + COL_W / 2}
                y={node.y + node.h + 9}
                textAnchor="middle"
                fontSize={8}
                fill="#9ca3af"
                className="select-none"
              >
                {formatNumber(node.votes)}
              </text>
            )}
          </g>
        )
      })}
    </>
  )
}

export function VoteTransferChart({ electionHistory }: VoteTransferChartProps) {
  const state = useStateConfig()
  const svgRef = React.useRef<SVGSVGElement>(null)
  const touchTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const [tooltip, setTooltip] = React.useState<TooltipState | null>(null)

  const layout = React.useMemo(() => {
    const getColor = makeGetColor((party) => getConfigPartyColor(party, state.code))
    return buildVoteTransferLayout(electionHistory, getColor)
  }, [electionHistory, state.code])

  React.useEffect(
    () => () => {
      if (touchTimerRef.current) clearTimeout(touchTimerRef.current)
    },
    [],
  )

  if (!layout) return null
  const { prev, recent, leftNodes, rightNodes, ribbons, legend } = layout

  function toSvgPoint(clientX: number, clientY: number): Point {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    return {
      x: (clientX - rect.left) * (SVG_W / rect.width),
      y: (clientY - rect.top) * (SVG_H / rect.height),
    }
  }

  function showTooltip(pos: Point, next: Omit<TooltipState, 'x' | 'y'>, autoHide = false) {
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current)
    setTooltip({ ...next, ...pos })
    if (autoHide) touchTimerRef.current = setTimeout(() => setTooltip(null), 3000)
  }

  function hideTooltip() {
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current)
    setTooltip(null)
  }

  function ribbonTooltip(r: Ribbon): Omit<TooltipState, 'x' | 'y'> {
    return {
      party: r.party,
      votes: r.rVotes,
      pct: recent.votesPolled > 0 ? (r.rVotes / recent.votesPolled) * 100 : null,
      color: r.color,
      year: recent.year,
      prevVotes: r.lVotes,
      prevYear: prev.year,
    }
  }

  const isRibbonTooltip = tooltip?.prevVotes !== undefined
  const ttH = isRibbonTooltip ? 82 : 62
  const ttX = tooltip ? (tooltip.x + 12 > SVG_W - TT_W ? tooltip.x - TT_W - 8 : tooltip.x + 12) : 0
  const ttY = tooltip ? (tooltip.y + ttH + 12 > SVG_H ? tooltip.y - ttH - 8 : tooltip.y + 8) : 0

  const summary = ribbons
    .map((r) => `${r.party} ${formatNumber(r.lVotes)} to ${formatNumber(r.rVotes)} votes`)
    .join('; ')

  return (
    <Card>
      <CardContent className="pt-5 pb-4">
        {/* Year labels — widths match SVG column percentage (56/500 = 11.2%) */}
        <div
          className="flex text-xs font-bold text-muted-foreground mb-1 select-none"
          aria-hidden="true"
        >
          <span className="w-[11.2%] shrink-0">{prev.year}</span>
          <span className="flex-1" />
          <span className="w-[11.2%] shrink-0 text-right">{recent.year}</span>
        </div>

        <div className="w-full overflow-hidden">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full cursor-default sm:max-h-[380px]"
            style={{ display: 'block' }}
            role="img"
            aria-labelledby="vote-transfer-title vote-transfer-desc"
            onMouseLeave={hideTooltip}
            onTouchEnd={(e) => {
              if ((e.target as SVGElement).tagName === 'svg') hideTooltip()
            }}
          >
            <title id="vote-transfer-title">
              Vote comparison {prev.year} vs {recent.year}
            </title>
            <desc id="vote-transfer-desc">{summary || 'No party contested both elections.'}</desc>

            {ribbons.map((r) => (
              <path
                key={r.key}
                d={r.path}
                fill={r.color}
                fillOpacity={0.28}
                stroke={r.color}
                strokeOpacity={0.45}
                strokeWidth={0.5}
                style={{ cursor: 'pointer' }}
                onMouseMove={(e) => showTooltip(toSvgPoint(e.clientX, e.clientY), ribbonTooltip(r))}
                onMouseLeave={hideTooltip}
                onTouchEnd={(e) => {
                  e.stopPropagation()
                  const t = e.changedTouches[0]
                  showTooltip(toSvgPoint(t.clientX, t.clientY), ribbonTooltip(r), true)
                }}
              />
            ))}

            <AlluvialColumn
              nodes={leftNodes}
              x={0}
              year={prev.year}
              polled={prev.votesPolled}
              toSvgPoint={toSvgPoint}
              onShow={showTooltip}
              onHide={hideTooltip}
            />
            <AlluvialColumn
              nodes={rightNodes}
              x={SVG_W - COL_W}
              year={recent.year}
              polled={recent.votesPolled}
              toSvgPoint={toSvgPoint}
              onShow={showTooltip}
              onHide={hideTooltip}
            />

            {tooltip && (
              <g pointerEvents="none">
                <rect
                  x={ttX}
                  y={ttY}
                  width={TT_W}
                  height={ttH}
                  rx={4}
                  fill="white"
                  stroke="#e5e7eb"
                  strokeWidth={1}
                  filter="drop-shadow(0 2px 4px rgba(0,0,0,0.12))"
                />
                <rect x={ttX} y={ttY} width={4} height={ttH} rx={2} fill={tooltip.color} />
                <text
                  x={ttX + 10}
                  y={ttY + 14}
                  fontSize={10}
                  fontWeight="700"
                  fill="#111827"
                  className="select-none"
                >
                  {truncateLabel(tooltip.party, TOOLTIP_LABEL_CHARS)}
                </text>
                <text
                  x={ttX + TT_W - 6}
                  y={ttY + 14}
                  fontSize={9}
                  fill="#6b7280"
                  textAnchor="end"
                  className="select-none"
                >
                  {tooltip.year}
                </text>
                <text x={ttX + 10} y={ttY + 28} fontSize={9} fill="#374151" className="select-none">
                  Votes: {tooltip.votes.toLocaleString()}
                </text>
                <text x={ttX + 10} y={ttY + 42} fontSize={9} fill="#374151" className="select-none">
                  Vote share: {tooltip.pct === null ? 'n/a' : `${tooltip.pct.toFixed(1)}%`}
                </text>
                {isRibbonTooltip && tooltip.prevVotes !== undefined && (
                  <>
                    <text
                      x={ttX + 10}
                      y={ttY + 57}
                      fontSize={9}
                      fill="#6b7280"
                      className="select-none"
                    >
                      {tooltip.prevYear}: {tooltip.prevVotes.toLocaleString()} votes
                    </text>
                    <text
                      x={ttX + 10}
                      y={ttY + 70}
                      fontSize={9}
                      fontWeight="600"
                      fill={tooltip.votes > tooltip.prevVotes ? '#16a34a' : '#dc2626'}
                      className="select-none"
                    >
                      {tooltip.votes > tooltip.prevVotes ? '▲' : '▼'}{' '}
                      {Math.abs(tooltip.votes - tooltip.prevVotes).toLocaleString()} votes
                    </text>
                  </>
                )}
              </g>
            )}
          </svg>
        </div>

        <table className="sr-only">
          <caption>
            Votes by party, {prev.year} and {recent.year}
          </caption>
          <thead>
            <tr>
              <th scope="col">Election</th>
              <th scope="col">Party</th>
              <th scope="col">Votes</th>
            </tr>
          </thead>
          <tbody>
            {[
              ...leftNodes.map((n) => ({ ...n, year: prev.year })),
              ...rightNodes.map((n) => ({ ...n, year: recent.year })),
            ].map((n) => (
              <tr key={n.key}>
                <td>{n.year}</td>
                <td>{n.party}</td>
                <td>{n.votes.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 pt-3 border-t" aria-hidden="true">
          {legend.map(({ party, color }) => (
            <div key={party} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: color }} />
              <span className="text-xs text-muted-foreground">{party}</span>
            </div>
          ))}
        </div>

        <p className="text-[10px] text-muted-foreground/60 mt-2 italic">
          Block height = votes. Ribbons connect the same party across elections (independents are
          not linked). Others includes smaller candidates and rejected votes (and NOTA where it is
          not shown separately). A party with no ribbon did not contest or was not among the leading
          candidates in the other election.
        </p>
      </CardContent>
    </Card>
  )
}
