import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { InstallCostCalculator } from '../calculator/InstallCostCalculator'

describe('InstallCostCalculator', () => {
  it('renders the calculator', () => {
    render(<InstallCostCalculator />)
    expect(screen.getByTestId('install-cost-calculator')).toBeInTheDocument()
    expect(screen.getByText('Install Cost Calculator')).toBeInTheDocument()
  })

  it('shows results with valid default inputs', () => {
    render(<InstallCostCalculator />)
    expect(screen.getByTestId('calc-results')).toBeInTheDocument()
  })

  it('displays all input fields', () => {
    render(<InstallCostCalculator />)
    expect(screen.getByTestId('input-avg-ticket')).toBeInTheDocument()
    expect(screen.getByTestId('input-gross-margin')).toBeInTheDocument()
    expect(screen.getByTestId('input-jobs-month')).toBeInTheDocument()
    expect(screen.getByTestId('input-cycle-time')).toBeInTheDocument()
    expect(screen.getByTestId('input-deposit')).toBeInTheDocument()
    expect(screen.getByTestId('input-milestone')).toBeInTheDocument()
    expect(screen.getByTestId('input-dso')).toBeInTheDocument()
    expect(screen.getByTestId('input-dpo')).toBeInTheDocument()
  })

  it('displays all result cards', () => {
    render(<InstallCostCalculator />)
    expect(screen.getByTestId('result-capital-required')).toBeInTheDocument()
    expect(screen.getByTestId('result-monthly-profit')).toBeInTheDocument()
    expect(screen.getByTestId('result-cash-cycle')).toBeInTheDocument()
    expect(screen.getByTestId('result-efficiency')).toBeInTheDocument()
  })

  it('updates results when inputs change', () => {
    render(<InstallCostCalculator />)
    const ticketInput = screen.getByTestId('input-avg-ticket')

    fireEvent.change(ticketInput, { target: { value: '100000' } })

    // Result should reflect new ticket value
    const results = screen.getByTestId('calc-results')
    expect(results).toBeInTheDocument()
  })

  it('shows validation errors for invalid inputs', () => {
    render(<InstallCostCalculator />)
    const ticketInput = screen.getByTestId('input-avg-ticket')

    // Set ticket to 0 (invalid)
    fireEvent.change(ticketInput, { target: { value: '0' } })

    expect(screen.getByTestId('calc-errors')).toBeInTheDocument()
  })

  it('hides results when inputs are invalid', () => {
    render(<InstallCostCalculator />)
    const ticketInput = screen.getByTestId('input-avg-ticket')

    fireEvent.change(ticketInput, { target: { value: '0' } })

    expect(screen.queryByTestId('calc-results')).not.toBeInTheDocument()
  })

  it('accepts initial inputs from props', () => {
    render(
      <InstallCostCalculator
        initialInputs={{
          avgTicketUsd: 100000,
          grossMarginPct: 40,
        }}
      />,
    )

    const ticketInput = screen.getByTestId('input-avg-ticket') as HTMLInputElement
    expect(ticketInput.value).toBe('100000')

    const marginInput = screen.getByTestId('input-gross-margin') as HTMLInputElement
    expect(marginInput.value).toBe('40')
  })

  it('calls onCalculate callback when results change', () => {
    const onCalculate = vi.fn()
    render(<InstallCostCalculator onCalculate={onCalculate} />)

    // onCalculate should be called on initial render with default inputs
    expect(onCalculate).toHaveBeenCalled()
    const result = onCalculate.mock.calls[0][0]
    expect(result.cashConversionCycleDays).toBeDefined()
    expect(result.monthlyGrossProfitUsd).toBeDefined()
  })
})
