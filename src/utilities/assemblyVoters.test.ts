import { describe, expect, test } from 'vitest'

import { parseVoters } from './assemblyVoters'

describe('parseVoters', () => {
  test('coerces numeric strings and reads the reserved flag', () => {
    expect(
      parseVoters({ male: '100', female: 120, trans: '2', total: '222', isReservedAc: true }),
    ).toEqual({ male: 100, female: 120, trans: 2, total: 222, isReservedAc: true })
  })

  test('falls back to zeros for missing or non-object values', () => {
    const empty = { male: 0, female: 0, trans: 0, total: 0, isReservedAc: false }
    expect(parseVoters(null)).toEqual(empty)
    expect(parseVoters('n/a')).toEqual(empty)
    expect(parseVoters([1, 2])).toEqual(empty)
    expect(parseVoters({ total: 'abc' })).toEqual(empty)
  })
})
