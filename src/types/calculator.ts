/** Inputs for the install cost calculator */
export interface InstallCostInputs {
  /** Average contract value per install job (USD) */
  avgTicketUsd: number
  /** Gross margin percentage (0-100) */
  grossMarginPct: number
  /** Number of install jobs per month */
  jobsPerMonth: number
  /** Average cycle time from start to completion (days) */
  cycleTimeDays: number
  /** Upfront deposit collected as fraction of contract (0-1) */
  depositPct: number
  /** Milestone billing collected during install as fraction (0-1) */
  milestoneBillingPct: number
  /** Days Sales Outstanding */
  dsoDays: number
  /** Days Payable Outstanding */
  dpoDays: number
  /** Average days inventory is held before use */
  inventoryTurnDays: number
}

/** Computed results from the install cost calculator */
export interface InstallCostResult {
  /** Cash conversion cycle in days */
  cashConversionCycleDays: number
  /** Monthly gross profit in USD */
  monthlyGrossProfitUsd: number
  /** Capital tied up in active installs (USD) */
  capitalRequiredInProcessUsd: number
  /** How many times capital turns over per year */
  turnsPerYear: number
  /** Cost of goods per job (USD) */
  cogsPerJob: number
  /** Labor + materials cost estimate per job (USD) */
  totalCostPerJob: number
  /** Net revenue per job after COGS (USD) */
  netRevenuePerJob: number
  /** Monthly revenue run rate (USD) */
  monthlyRevenueUsd: number
  /** Capital efficiency ratio */
  capitalEfficiencyRatio: number
  /** Estimated annual revenue (USD) */
  annualRevenueUsd: number
  /** Estimated annual gross profit (USD) */
  annualGrossProfitUsd: number
}

/** A deal in the CRM pipeline */
export interface Deal {
  id: string
  name: string
  customer: string
  rep: string
  contractValueUsd: number
  grossMarginPct: number
  cycleTimeDays: number
  depositPct: number
  milestoneBillingPct: number
  stage: DealStage
  createdAt: string
  expectedCloseDate: string
}

export type DealStage =
  | 'prospect'
  | 'qualified'
  | 'proposal'
  | 'negotiation'
  | 'closed_won'
  | 'closed_lost'

/** A sales rep in the CRM */
export interface Rep {
  id: string
  name: string
  email: string
  region: string
  activeDeals: number
  closedWonCount: number
  closedWonValueUsd: number
  avgCycleTimeDays: number
  avgMarginPct: number
}
