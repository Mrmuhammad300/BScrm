/** Format a number as USD currency */
export function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

/** Format a number as a percentage */
export function formatPct(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

/** Format a number with commas */
export function formatNumber(value: number, decimals = 1): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/** Get stage display label and color class */
export function getStageDisplay(stage: string): { label: string; className: string } {
  const map: Record<string, { label: string; className: string }> = {
    prospect: { label: 'Prospect', className: 'stage-prospect' },
    qualified: { label: 'Qualified', className: 'stage-qualified' },
    proposal: { label: 'Proposal', className: 'stage-proposal' },
    negotiation: { label: 'Negotiation', className: 'stage-negotiation' },
    closed_won: { label: 'Closed Won', className: 'stage-won' },
    closed_lost: { label: 'Closed Lost', className: 'stage-lost' },
  }
  return map[stage] ?? { label: stage, className: '' }
}
