import { useState, useMemo } from 'react'
import type { InstallCostInputs } from '../../types/calculator'
import { calculateInstallCost, validateInputs, DEFAULT_INPUTS } from '../../lib/calculator'
import { formatUsd, formatNumber, formatPct } from '../../lib/format'

interface Props {
  /** Optional initial values (e.g. from a selected deal) */
  initialInputs?: Partial<InstallCostInputs>
  /** Called when calculation is run, for parent components to consume results */
  onCalculate?: (result: ReturnType<typeof calculateInstallCost>) => void
}

export function InstallCostCalculator({ initialInputs, onCalculate }: Props) {
  const [inputs, setInputs] = useState<InstallCostInputs>({
    ...DEFAULT_INPUTS,
    ...initialInputs,
  })

  const errors = useMemo(() => validateInputs(inputs), [inputs])
  const result = useMemo(() => {
    if (errors.length > 0) return null
    const r = calculateInstallCost(inputs)
    onCalculate?.(r)
    return r
  }, [inputs, errors, onCalculate])

  function updateField(field: keyof InstallCostInputs, rawValue: string) {
    const value = parseFloat(rawValue)
    if (!isNaN(value)) {
      setInputs((prev) => ({ ...prev, [field]: value }))
    }
  }

  return (
    <div className="calculator" data-testid="install-cost-calculator">
      <h2 className="calculator-title">Install Cost Calculator</h2>
      <p className="calculator-subtitle">
        Estimate capital requirements and returns for approval
      </p>

      <div className="calc-grid">
        <div className="calc-inputs">
          <h3 className="section-label">Deal Parameters</h3>

          <InputField
            label="Avg Ticket"
            value={inputs.avgTicketUsd}
            onChange={(v) => updateField('avgTicketUsd', v)}
            prefix="$"
            testId="input-avg-ticket"
          />
          <InputField
            label="Gross Margin"
            value={inputs.grossMarginPct}
            onChange={(v) => updateField('grossMarginPct', v)}
            suffix="%"
            testId="input-gross-margin"
          />
          <InputField
            label="Jobs / Month"
            value={inputs.jobsPerMonth}
            onChange={(v) => updateField('jobsPerMonth', v)}
            testId="input-jobs-month"
          />
          <InputField
            label="Cycle Time"
            value={inputs.cycleTimeDays}
            onChange={(v) => updateField('cycleTimeDays', v)}
            suffix="days"
            testId="input-cycle-time"
          />

          <h3 className="section-label">Billing Terms</h3>

          <InputField
            label="Deposit"
            value={inputs.depositPct * 100}
            onChange={(v) => updateField('depositPct', String(parseFloat(v) / 100))}
            suffix="%"
            testId="input-deposit"
          />
          <InputField
            label="Milestone Billing"
            value={inputs.milestoneBillingPct * 100}
            onChange={(v) => updateField('milestoneBillingPct', String(parseFloat(v) / 100))}
            suffix="%"
            testId="input-milestone"
          />

          <h3 className="section-label">Cash Cycle</h3>

          <InputField
            label="DSO"
            value={inputs.dsoDays}
            onChange={(v) => updateField('dsoDays', v)}
            suffix="days"
            testId="input-dso"
          />
          <InputField
            label="DPO"
            value={inputs.dpoDays}
            onChange={(v) => updateField('dpoDays', v)}
            suffix="days"
            testId="input-dpo"
          />

          {errors.length > 0 && (
            <div className="calc-errors" data-testid="calc-errors">
              {errors.map((e, i) => (
                <p key={i}>{e}</p>
              ))}
            </div>
          )}
        </div>

        {result && (
          <div className="calc-results" data-testid="calc-results">
            <h3 className="section-label">Quick Approval Summary</h3>

            <div className="result-cards">
              <ResultCard
                label="Capital Required"
                value={formatUsd(result.capitalRequiredInProcessUsd)}
                detail="Working capital tied up in active installs"
                testId="result-capital-required"
              />
              <ResultCard
                label="Monthly Gross Profit"
                value={formatUsd(result.monthlyGrossProfitUsd)}
                detail={`${formatUsd(result.annualGrossProfitUsd)} / year`}
                highlight
                testId="result-monthly-profit"
              />
              <ResultCard
                label="Cash Conversion Cycle"
                value={`${formatNumber(result.cashConversionCycleDays, 0)} days`}
                detail={`${formatNumber(result.turnsPerYear)}x turns / year`}
                testId="result-cash-cycle"
              />
              <ResultCard
                label="Capital Efficiency"
                value={`${formatNumber(result.capitalEfficiencyRatio, 2)}x`}
                detail="Monthly GP per dollar deployed"
                testId="result-efficiency"
              />
            </div>

            <div className="result-breakdown">
              <h3 className="section-label">Per-Job Economics</h3>
              <table className="breakdown-table">
                <tbody>
                  <tr>
                    <td>Contract Value</td>
                    <td>{formatUsd(inputs.avgTicketUsd)}</td>
                  </tr>
                  <tr>
                    <td>COGS</td>
                    <td>{formatUsd(result.cogsPerJob)}</td>
                  </tr>
                  <tr>
                    <td>Net Revenue / Job</td>
                    <td className="highlight-value">{formatUsd(result.netRevenuePerJob)}</td>
                  </tr>
                  <tr>
                    <td>Margin</td>
                    <td>{formatPct(inputs.grossMarginPct)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="result-breakdown">
              <h3 className="section-label">Monthly / Annual</h3>
              <table className="breakdown-table">
                <tbody>
                  <tr>
                    <td>Monthly Revenue</td>
                    <td>{formatUsd(result.monthlyRevenueUsd)}</td>
                  </tr>
                  <tr>
                    <td>Annual Revenue</td>
                    <td className="highlight-value">{formatUsd(result.annualRevenueUsd)}</td>
                  </tr>
                  <tr>
                    <td>Annual Gross Profit</td>
                    <td className="highlight-value">{formatUsd(result.annualGrossProfitUsd)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function InputField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  testId,
}: {
  label: string
  value: number
  onChange: (v: string) => void
  prefix?: string
  suffix?: string
  testId: string
}) {
  return (
    <div className="input-field">
      <label>{label}</label>
      <div className="input-wrapper">
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          data-testid={testId}
        />
        {suffix && <span className="input-affix">{suffix}</span>}
      </div>
    </div>
  )
}

function ResultCard({
  label,
  value,
  detail,
  highlight,
  testId,
}: {
  label: string
  value: string
  detail: string
  highlight?: boolean
  testId: string
}) {
  return (
    <div className={`result-card ${highlight ? 'result-card-highlight' : ''}`} data-testid={testId}>
      <span className="result-card-label">{label}</span>
      <span className="result-card-value">{value}</span>
      <span className="result-card-detail">{detail}</span>
    </div>
  )
}
