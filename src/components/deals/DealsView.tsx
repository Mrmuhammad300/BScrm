import { useState } from 'react'
import type { Deal } from '../../types/calculator'
import { SAMPLE_DEALS } from '../../data/sampleData'
import { formatUsd, getStageDisplay } from '../../lib/format'
import { InstallCostCalculator } from '../calculator/InstallCostCalculator'

export function DealsView() {
  const [deals] = useState<Deal[]>(SAMPLE_DEALS)
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null)
  const [filterStage, setFilterStage] = useState<string>('all')

  const filteredDeals =
    filterStage === 'all' ? deals : deals.filter((d) => d.stage === filterStage)

  const totalPipeline = deals
    .filter((d) => d.stage !== 'closed_lost')
    .reduce((sum, d) => sum + d.contractValueUsd, 0)

  const activeCount = deals.filter(
    (d) => d.stage !== 'closed_won' && d.stage !== 'closed_lost',
  ).length

  return (
    <div className="view-container" data-testid="deals-view">
      <div className="view-header">
        <div>
          <h1 className="view-title">Deals</h1>
          <p className="view-subtitle">
            {activeCount} active &middot; {formatUsd(totalPipeline)} pipeline
          </p>
        </div>
        <div className="view-filters">
          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            data-testid="stage-filter"
          >
            <option value="all">All Stages</option>
            <option value="prospect">Prospect</option>
            <option value="qualified">Qualified</option>
            <option value="proposal">Proposal</option>
            <option value="negotiation">Negotiation</option>
            <option value="closed_won">Closed Won</option>
            <option value="closed_lost">Closed Lost</option>
          </select>
        </div>
      </div>

      <div className="deals-layout">
        <div className="deals-table-wrapper">
          <table className="deals-table" data-testid="deals-table">
            <thead>
              <tr>
                <th>Deal</th>
                <th>Customer</th>
                <th>Rep</th>
                <th>Value</th>
                <th>Margin</th>
                <th>Stage</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal) => {
                const stage = getStageDisplay(deal.stage)
                return (
                  <tr key={deal.id} data-testid={`deal-row-${deal.id}`}>
                    <td>
                      <span className="deal-name">{deal.name}</span>
                      <span className="deal-id">{deal.id}</span>
                    </td>
                    <td>{deal.customer}</td>
                    <td>{deal.rep}</td>
                    <td>{formatUsd(deal.contractValueUsd)}</td>
                    <td>{deal.grossMarginPct}%</td>
                    <td>
                      <span className={`stage-badge ${stage.className}`}>{stage.label}</span>
                    </td>
                    <td>
                      <button
                        className="btn-calc"
                        onClick={() => setSelectedDeal(deal)}
                        data-testid={`calc-btn-${deal.id}`}
                      >
                        Calculate
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {selectedDeal && (
          <div className="deal-calculator-panel" data-testid="deal-calculator-panel">
            <div className="panel-header">
              <h3>{selectedDeal.name}</h3>
              <button
                className="btn-close"
                onClick={() => setSelectedDeal(null)}
                data-testid="close-calculator"
              >
                &times;
              </button>
            </div>
            <InstallCostCalculator
              key={selectedDeal.id}
              initialInputs={{
                avgTicketUsd: selectedDeal.contractValueUsd,
                grossMarginPct: selectedDeal.grossMarginPct,
                cycleTimeDays: selectedDeal.cycleTimeDays,
                depositPct: selectedDeal.depositPct,
                milestoneBillingPct: selectedDeal.milestoneBillingPct,
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
