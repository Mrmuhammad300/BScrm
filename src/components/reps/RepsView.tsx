import { useState } from 'react'
import type { Rep } from '../../types/calculator'
import { SAMPLE_REPS } from '../../data/sampleData'
import { formatUsd, formatNumber } from '../../lib/format'

export function RepsView() {
  const [reps] = useState<Rep[]>(SAMPLE_REPS)

  const totalClosedValue = reps.reduce((sum, r) => sum + r.closedWonValueUsd, 0)
  const totalClosedCount = reps.reduce((sum, r) => sum + r.closedWonCount, 0)

  return (
    <div className="view-container" data-testid="reps-view">
      <div className="view-header">
        <div>
          <h1 className="view-title">Reps</h1>
          <p className="view-subtitle">
            {reps.length} reps &middot; {totalClosedCount} closed won &middot;{' '}
            {formatUsd(totalClosedValue)} total
          </p>
        </div>
      </div>

      <div className="reps-grid">
        {reps.map((rep) => (
          <div key={rep.id} className="rep-card" data-testid={`rep-card-${rep.id}`}>
            <div className="rep-card-header">
              <div className="rep-avatar">{rep.name.split(' ').map((n) => n[0]).join('')}</div>
              <div>
                <h3 className="rep-name">{rep.name}</h3>
                <p className="rep-region">{rep.region}</p>
              </div>
            </div>

            <div className="rep-stats">
              <StatItem label="Active Deals" value={String(rep.activeDeals)} />
              <StatItem label="Closed Won" value={String(rep.closedWonCount)} />
              <StatItem label="Revenue" value={formatUsd(rep.closedWonValueUsd)} />
              <StatItem label="Avg Cycle" value={`${formatNumber(rep.avgCycleTimeDays, 0)}d`} />
              <StatItem label="Avg Margin" value={`${rep.avgMarginPct}%`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-item">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  )
}
