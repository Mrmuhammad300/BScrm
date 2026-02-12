import type { InstallCostInputs, InstallCostResult } from '../types/calculator'

/**
 * Computes install cost metrics from the given inputs.
 *
 * Formulas derived from the Capital Recycling Speed Projection module:
 * - Cash Conversion Cycle = cycleTimeDays + dsoDays - dpoDays
 * - Monthly Gross Profit = avgTicket * jobsPerMonth * (grossMarginPct/100)
 * - Capital In Process = avgTicket * jobsPerMonth * (1 - depositPct - milestoneBillingPct) * (cycleTimeDays/30)
 * - Turns Per Year = 365 / cashConversionCycleDays
 */
export function calculateInstallCost(inputs: InstallCostInputs): InstallCostResult {
  const {
    avgTicketUsd,
    grossMarginPct,
    jobsPerMonth,
    cycleTimeDays,
    depositPct,
    milestoneBillingPct,
    dsoDays,
    dpoDays,
  } = inputs

  // Core cash cycle calculation
  const cashConversionCycleDays = cycleTimeDays + dsoDays - dpoDays

  // Revenue and profit
  const monthlyRevenueUsd = avgTicketUsd * jobsPerMonth
  const marginFraction = grossMarginPct / 100
  const monthlyGrossProfitUsd = monthlyRevenueUsd * marginFraction

  // Capital tied up in work-in-progress installs
  const unbilledFraction = 1 - depositPct - milestoneBillingPct
  const capitalRequiredInProcessUsd =
    avgTicketUsd * jobsPerMonth * unbilledFraction * (cycleTimeDays / 30)

  // Capital velocity
  // Guard against zero or negative cycle (would mean infinite turns)
  const turnsPerYear = cashConversionCycleDays > 0 ? 365 / cashConversionCycleDays : 0

  // Per-job economics
  const cogsPerJob = avgTicketUsd * (1 - marginFraction)
  const totalCostPerJob = cogsPerJob
  const netRevenuePerJob = avgTicketUsd - cogsPerJob

  // Capital efficiency: gross profit generated per dollar of capital in process
  const capitalEfficiencyRatio =
    capitalRequiredInProcessUsd > 0
      ? monthlyGrossProfitUsd / capitalRequiredInProcessUsd
      : 0

  const annualRevenueUsd = monthlyRevenueUsd * 12
  const annualGrossProfitUsd = monthlyGrossProfitUsd * 12

  return {
    cashConversionCycleDays,
    monthlyGrossProfitUsd,
    capitalRequiredInProcessUsd,
    turnsPerYear,
    cogsPerJob,
    totalCostPerJob,
    netRevenuePerJob,
    monthlyRevenueUsd,
    capitalEfficiencyRatio,
    annualRevenueUsd,
    annualGrossProfitUsd,
  }
}

/** Default inputs for a typical install deal */
export const DEFAULT_INPUTS: InstallCostInputs = {
  avgTicketUsd: 45000,
  grossMarginPct: 35,
  jobsPerMonth: 8,
  cycleTimeDays: 21,
  depositPct: 0.2,
  milestoneBillingPct: 0.3,
  dsoDays: 45,
  dpoDays: 30,
  inventoryTurnDays: 15,
}

/** Validates inputs and returns error messages, or empty array if valid */
export function validateInputs(inputs: InstallCostInputs): string[] {
  const errors: string[] = []

  if (inputs.avgTicketUsd <= 0) errors.push('Average ticket must be greater than 0')
  if (inputs.grossMarginPct < 0 || inputs.grossMarginPct > 100)
    errors.push('Gross margin must be between 0 and 100')
  if (inputs.jobsPerMonth < 0) errors.push('Jobs per month cannot be negative')
  if (inputs.cycleTimeDays <= 0) errors.push('Cycle time must be greater than 0')
  if (inputs.depositPct < 0 || inputs.depositPct > 1)
    errors.push('Deposit % must be between 0 and 1')
  if (inputs.milestoneBillingPct < 0 || inputs.milestoneBillingPct > 1)
    errors.push('Milestone billing % must be between 0 and 1')
  if (inputs.depositPct + inputs.milestoneBillingPct > 1)
    errors.push('Deposit + milestone billing cannot exceed 100%')
  if (inputs.dsoDays < 0) errors.push('DSO cannot be negative')
  if (inputs.dpoDays < 0) errors.push('DPO cannot be negative')
  if (inputs.inventoryTurnDays < 0) errors.push('Inventory turn days cannot be negative')

  return errors
}
