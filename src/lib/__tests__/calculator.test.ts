import { describe, it, expect } from 'vitest'
import { calculateInstallCost, validateInputs, DEFAULT_INPUTS } from '../calculator'
import type { InstallCostInputs } from '../../types/calculator'

describe('calculateInstallCost', () => {
  it('computes correct cash conversion cycle', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    // cycleTimeDays(21) + dsoDays(45) - dpoDays(30) = 36
    expect(result.cashConversionCycleDays).toBe(36)
  })

  it('computes correct monthly gross profit', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    // avgTicket(45000) * jobsPerMonth(8) * margin(0.35) = 126,000
    expect(result.monthlyGrossProfitUsd).toBeCloseTo(126000, 0)
  })

  it('computes capital required in process', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    // 45000 * 8 * (1 - 0.2 - 0.3) * (21/30) = 45000 * 8 * 0.5 * 0.7 = 126,000
    expect(result.capitalRequiredInProcessUsd).toBeCloseTo(126000, 0)
  })

  it('computes turns per year', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    // 365 / 36 ≈ 10.14
    expect(result.turnsPerYear).toBeCloseTo(10.14, 1)
  })

  it('computes per-job economics', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    // COGS = 45000 * (1 - 0.35) = 29,250
    expect(result.cogsPerJob).toBe(29250)
    // Net revenue = 45000 - 29250 = 15,750
    expect(result.netRevenuePerJob).toBe(15750)
  })

  it('computes annual figures', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    expect(result.annualRevenueUsd).toBe(45000 * 8 * 12)
    expect(result.annualGrossProfitUsd).toBeCloseTo(126000 * 12, 0)
  })

  it('computes capital efficiency ratio', () => {
    const result = calculateInstallCost(DEFAULT_INPUTS)
    // monthlyGrossProfit(126000) / capitalInProcess(126000) = 1.0
    expect(result.capitalEfficiencyRatio).toBe(1)
  })

  it('handles zero jobs per month gracefully', () => {
    const inputs: InstallCostInputs = { ...DEFAULT_INPUTS, jobsPerMonth: 0 }
    const result = calculateInstallCost(inputs)
    expect(result.monthlyGrossProfitUsd).toBe(0)
    expect(result.capitalRequiredInProcessUsd).toBe(0)
    expect(result.capitalEfficiencyRatio).toBe(0)
  })

  it('handles zero cash conversion cycle (returns 0 turns)', () => {
    // cycleTime(10) + dso(20) - dpo(30) = 0
    const inputs: InstallCostInputs = {
      ...DEFAULT_INPUTS,
      cycleTimeDays: 10,
      dsoDays: 20,
      dpoDays: 30,
    }
    const result = calculateInstallCost(inputs)
    expect(result.cashConversionCycleDays).toBe(0)
    expect(result.turnsPerYear).toBe(0)
  })

  it('handles negative cash conversion cycle (returns 0 turns)', () => {
    const inputs: InstallCostInputs = {
      ...DEFAULT_INPUTS,
      cycleTimeDays: 5,
      dsoDays: 10,
      dpoDays: 30,
    }
    const result = calculateInstallCost(inputs)
    expect(result.cashConversionCycleDays).toBe(-15)
    expect(result.turnsPerYear).toBe(0)
  })

  it('handles 100% deposit + milestone (no capital required)', () => {
    const inputs: InstallCostInputs = {
      ...DEFAULT_INPUTS,
      depositPct: 0.5,
      milestoneBillingPct: 0.5,
    }
    const result = calculateInstallCost(inputs)
    expect(result.capitalRequiredInProcessUsd).toBe(0)
    expect(result.capitalEfficiencyRatio).toBe(0)
  })

  it('scales linearly with job count', () => {
    const base = calculateInstallCost({ ...DEFAULT_INPUTS, jobsPerMonth: 4 })
    const doubled = calculateInstallCost({ ...DEFAULT_INPUTS, jobsPerMonth: 8 })
    expect(doubled.monthlyGrossProfitUsd).toBe(base.monthlyGrossProfitUsd * 2)
    expect(doubled.capitalRequiredInProcessUsd).toBe(base.capitalRequiredInProcessUsd * 2)
  })

  it('handles high-margin scenario', () => {
    const inputs: InstallCostInputs = { ...DEFAULT_INPUTS, grossMarginPct: 80 }
    const result = calculateInstallCost(inputs)
    expect(result.cogsPerJob).toBeCloseTo(45000 * 0.2, 0)
    expect(result.netRevenuePerJob).toBeCloseTo(45000 * 0.8, 0)
  })

  it('handles zero-margin scenario', () => {
    const inputs: InstallCostInputs = { ...DEFAULT_INPUTS, grossMarginPct: 0 }
    const result = calculateInstallCost(inputs)
    expect(result.cogsPerJob).toBe(45000)
    expect(result.netRevenuePerJob).toBe(0)
    expect(result.monthlyGrossProfitUsd).toBe(0)
  })
})

describe('validateInputs', () => {
  it('returns empty array for valid default inputs', () => {
    expect(validateInputs(DEFAULT_INPUTS)).toEqual([])
  })

  it('rejects negative avg ticket', () => {
    const errors = validateInputs({ ...DEFAULT_INPUTS, avgTicketUsd: -100 })
    expect(errors.length).toBeGreaterThan(0)
    expect(errors[0]).toContain('Average ticket')
  })

  it('rejects zero avg ticket', () => {
    const errors = validateInputs({ ...DEFAULT_INPUTS, avgTicketUsd: 0 })
    expect(errors.length).toBeGreaterThan(0)
  })

  it('rejects margin out of range', () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, grossMarginPct: -1 }).length).toBeGreaterThan(0)
    expect(validateInputs({ ...DEFAULT_INPUTS, grossMarginPct: 101 }).length).toBeGreaterThan(0)
  })

  it('allows 0% and 100% margin', () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, grossMarginPct: 0 })).toEqual([])
    expect(validateInputs({ ...DEFAULT_INPUTS, grossMarginPct: 100 })).toEqual([])
  })

  it('rejects negative jobs per month', () => {
    const errors = validateInputs({ ...DEFAULT_INPUTS, jobsPerMonth: -1 })
    expect(errors.length).toBeGreaterThan(0)
  })

  it('allows zero jobs per month', () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, jobsPerMonth: 0 })).toEqual([])
  })

  it('rejects deposit + milestone > 100%', () => {
    const errors = validateInputs({
      ...DEFAULT_INPUTS,
      depositPct: 0.6,
      milestoneBillingPct: 0.5,
    })
    expect(errors.some((e) => e.includes('exceed'))).toBe(true)
  })

  it('rejects negative DSO/DPO', () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, dsoDays: -1 }).length).toBeGreaterThan(0)
    expect(validateInputs({ ...DEFAULT_INPUTS, dpoDays: -5 }).length).toBeGreaterThan(0)
  })

  it('rejects negative inventory turn days', () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, inventoryTurnDays: -1 }).length).toBeGreaterThan(0)
  })

  it('rejects deposit out of range', () => {
    expect(validateInputs({ ...DEFAULT_INPUTS, depositPct: -0.1 }).length).toBeGreaterThan(0)
    expect(validateInputs({ ...DEFAULT_INPUTS, depositPct: 1.1 }).length).toBeGreaterThan(0)
  })

  it('returns multiple errors for multiple invalid fields', () => {
    const errors = validateInputs({
      ...DEFAULT_INPUTS,
      avgTicketUsd: 0,
      grossMarginPct: 150,
      cycleTimeDays: -1,
    })
    expect(errors.length).toBe(3)
  })
})
