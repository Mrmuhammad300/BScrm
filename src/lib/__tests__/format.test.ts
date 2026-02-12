import { describe, it, expect } from 'vitest'
import { formatUsd, formatPct, formatNumber, getStageDisplay } from '../format'

describe('formatUsd', () => {
  it('formats positive amounts', () => {
    expect(formatUsd(45000)).toBe('$45,000')
  })

  it('formats zero', () => {
    expect(formatUsd(0)).toBe('$0')
  })

  it('formats large numbers with commas', () => {
    expect(formatUsd(1250000)).toBe('$1,250,000')
  })

  it('rounds to whole dollars', () => {
    expect(formatUsd(45000.75)).toBe('$45,001')
  })

  it('formats negative amounts', () => {
    const result = formatUsd(-5000)
    expect(result).toContain('5,000')
  })
})

describe('formatPct', () => {
  it('formats with default 1 decimal', () => {
    expect(formatPct(35)).toBe('35.0%')
  })

  it('formats with custom decimals', () => {
    expect(formatPct(35.567, 2)).toBe('35.57%')
  })

  it('formats zero', () => {
    expect(formatPct(0)).toBe('0.0%')
  })
})

describe('formatNumber', () => {
  it('formats with default 1 decimal', () => {
    expect(formatNumber(10.14)).toBe('10.1')
  })

  it('formats with 0 decimals', () => {
    expect(formatNumber(36, 0)).toBe('36')
  })

  it('formats with 2 decimals', () => {
    expect(formatNumber(1.0, 2)).toBe('1.00')
  })
})

describe('getStageDisplay', () => {
  it('returns correct label for prospect', () => {
    expect(getStageDisplay('prospect').label).toBe('Prospect')
  })

  it('returns correct className for closed_won', () => {
    expect(getStageDisplay('closed_won').className).toBe('stage-won')
  })

  it('handles unknown stage gracefully', () => {
    const result = getStageDisplay('unknown_stage')
    expect(result.label).toBe('unknown_stage')
    expect(result.className).toBe('')
  })

  it('maps all known stages', () => {
    const stages = ['prospect', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost']
    for (const stage of stages) {
      const display = getStageDisplay(stage)
      expect(display.label).not.toBe(stage) // label should be human-readable
      expect(display.className).not.toBe('')
    }
  })
})
