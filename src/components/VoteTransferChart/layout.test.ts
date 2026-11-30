import { describe, expect, test } from 'vitest'

import {
  SVG_H,
  buildVoteTransferLayout,
  makeGetColor,
  truncateLabel,
  type ElectionYear,
} from './layout'

const unknownColor = () => '#607d8b'
const getColor = makeGetColor(unknownColor)

function election(year: number, candidates: [string, number][], polled = 1000): ElectionYear {
  return {
    year,
    totalVoters: 1500,
    votesPolled: polled,
    candidates: candidates.map(([party, votes], i) => ({ name: `c${i}`, party, votes })),
  }
}

describe('buildVoteTransferLayout', () => {
  test('returns null with fewer than two elections', () => {
    expect(buildVoteTransferLayout([election(2021, [['DMK', 500]])], getColor)).toBeNull()
  })

  test('gives same-party candidates unique keys and pairs them in vote order', () => {
    const layout = buildVoteTransferLayout(
      [
        election(1984, [
          ['AIADMK', 400],
          ['DMK', 300],
          ['AIADMK', 200],
        ]),
        election(1989, [
          ['DMK', 450],
          ['AIADMK', 250],
          ['AIADMK', 150],
        ]),
      ],
      getColor,
    )!

    const keys = [...layout.leftNodes, ...layout.rightNodes].map((n) => n.key)
    expect(new Set(keys).size).toBe(keys.length)

    const aiadmk = layout.ribbons.filter((r) => r.party === 'AIADMK')
    expect(aiadmk.map((r) => [r.lVotes, r.rVotes])).toEqual([
      [400, 250],
      [200, 150],
    ])
  })

  test('does not draw ribbons between unrelated independents', () => {
    const layout = buildVoteTransferLayout(
      [
        election(2017, [
          ['IND', 400],
          ['BJP', 300],
          ['SP', 200],
        ]),
        election(2022, [
          ['BJP', 450],
          ['IND', 250],
          ['SP', 150],
        ]),
      ],
      getColor,
    )!
    expect(layout.ribbons.map((r) => r.party).sort()).toEqual(['BJP', 'SP'])
  })

  test('pulls in a party that moved into the top 3 so it still gets a ribbon', () => {
    const layout = buildVoteTransferLayout(
      [
        election(2021, [
          ['DMK', 400],
          ['AIADMK', 300],
          ['NTK', 100],
          ['TVK', 50],
        ]),
        election(2026, [
          ['TVK', 450],
          ['DMK', 250],
          ['AIADMK', 150],
        ]),
      ],
      getColor,
    )!

    expect(layout.leftNodes.map((n) => n.party)).toContain('TVK')
    expect(layout.ribbons.find((r) => r.party === 'TVK')).toMatchObject({ lVotes: 50, rVotes: 450 })
    // Pulled-in votes are no longer double-counted in Others
    expect(layout.leftNodes.find((n) => n.kind === 'others')?.votes).toBe(150)
  })
  test('shows NOTA as its own block and keeps it out of the top 3 and Others', () => {
    const layout = buildVoteTransferLayout(
      [
        election(2017, [
          ['BJP', 500],
          ['SP', 300],
          ['BSP', 150],
        ]),
        election(2022, [
          ['BJP', 500],
          ['SP', 300],
          ['NOTA', 120],
          ['BSP', 50],
        ]),
      ],
      getColor,
    )!

    const right = layout.rightNodes
    expect(right.filter((n) => n.kind === 'party').map((n) => n.party)).toEqual([
      'BJP',
      'SP',
      'BSP',
    ])
    expect(right.find((n) => n.kind === 'nota')?.votes).toBe(120)
    expect(right.find((n) => n.kind === 'others')?.votes).toBe(30)
  })
  test('keeps every block inside the chart height', () => {
    const e = (year: number) =>
      election(year, [
        ['A', 500],
        ['B', 250],
        ['C', 100],
        ['D', 80],
        ['NOTA', 20],
      ])
    const layout = buildVoteTransferLayout([e(2017), e(2022)], getColor)!
    for (const n of [...layout.leftNodes, ...layout.rightNodes]) {
      expect(n.y + n.h).toBeLessThanOrEqual(SVG_H)
    }
  })
})

describe('makeGetColor', () => {
  test('gives an unconfigured party the same colour in both years despite a rank change', () => {
    const layout = buildVoteTransferLayout(
      [
        election(2017, [
          ['XYZ', 400],
          ['ABC', 300],
          ['PQR', 200],
        ]),
        election(2022, [
          ['ABC', 450],
          ['PQR', 250],
          ['XYZ', 150],
        ]),
      ],
      getColor,
    )!
    const color = (nodes: typeof layout.leftNodes) => nodes.find((n) => n.party === 'XYZ')?.color
    expect(color(layout.leftNodes)).toBe(color(layout.rightNodes))
  })

  test('prefers the configured colour', () => {
    expect(makeGetColor(() => '#ff0000')('DMK')).toBe('#ff0000')
  })
})

test('truncateLabel shortens long party names with an ellipsis', () => {
  expect(truncateLabel('Bahujan Samaj Party', 9)).toBe('Bahujan …')
  expect(truncateLabel('DMK', 9)).toBe('DMK')
})
