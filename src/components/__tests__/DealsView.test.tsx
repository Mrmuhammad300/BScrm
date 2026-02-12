import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { DealsView } from '../deals/DealsView'

describe('DealsView', () => {
  it('renders the deals view', () => {
    render(<DealsView />)
    expect(screen.getByTestId('deals-view')).toBeInTheDocument()
    expect(screen.getByText('Deals')).toBeInTheDocument()
  })

  it('displays the deals table', () => {
    render(<DealsView />)
    expect(screen.getByTestId('deals-table')).toBeInTheDocument()
  })

  it('renders all sample deals', () => {
    render(<DealsView />)
    expect(screen.getByTestId('deal-row-D-001')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-002')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-003')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-004')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-005')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-006')).toBeInTheDocument()
  })

  it('shows deal names and IDs', () => {
    render(<DealsView />)
    expect(screen.getByText('Solar Array - Riverside Commercial')).toBeInTheDocument()
    expect(screen.getByText('D-001')).toBeInTheDocument()
  })

  it('shows pipeline total in subtitle', () => {
    render(<DealsView />)
    const subtitle = screen.getByText(/pipeline/)
    expect(subtitle).toBeInTheDocument()
  })

  it('has stage filter dropdown', () => {
    render(<DealsView />)
    expect(screen.getByTestId('stage-filter')).toBeInTheDocument()
  })

  it('filters deals by stage', () => {
    render(<DealsView />)
    const filter = screen.getByTestId('stage-filter')

    fireEvent.change(filter, { target: { value: 'negotiation' } })

    // Should show only negotiation deals (D-001, D-006)
    expect(screen.getByTestId('deal-row-D-001')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-006')).toBeInTheDocument()
    expect(screen.queryByTestId('deal-row-D-002')).not.toBeInTheDocument()
  })

  it('shows all deals when filter is "all"', () => {
    render(<DealsView />)
    const filter = screen.getByTestId('stage-filter')

    fireEvent.change(filter, { target: { value: 'negotiation' } })
    fireEvent.change(filter, { target: { value: 'all' } })

    expect(screen.getByTestId('deal-row-D-001')).toBeInTheDocument()
    expect(screen.getByTestId('deal-row-D-002')).toBeInTheDocument()
  })

  it('has Calculate button for each deal', () => {
    render(<DealsView />)
    expect(screen.getByTestId('calc-btn-D-001')).toBeInTheDocument()
    expect(screen.getByTestId('calc-btn-D-002')).toBeInTheDocument()
  })

  it('opens calculator panel when Calculate is clicked', () => {
    render(<DealsView />)
    const calcBtn = screen.getByTestId('calc-btn-D-001')

    fireEvent.click(calcBtn)

    expect(screen.getByTestId('deal-calculator-panel')).toBeInTheDocument()
    // Deal name appears in both the table row and the panel header
    expect(screen.getAllByText('Solar Array - Riverside Commercial').length).toBeGreaterThanOrEqual(2)
  })

  it('closes calculator panel when close button is clicked', () => {
    render(<DealsView />)

    fireEvent.click(screen.getByTestId('calc-btn-D-001'))
    expect(screen.getByTestId('deal-calculator-panel')).toBeInTheDocument()

    fireEvent.click(screen.getByTestId('close-calculator'))
    expect(screen.queryByTestId('deal-calculator-panel')).not.toBeInTheDocument()
  })

  it('pre-fills calculator with deal values', () => {
    render(<DealsView />)

    fireEvent.click(screen.getByTestId('calc-btn-D-001'))

    // D-001 has contractValue 78000
    const ticketInput = screen.getByTestId('input-avg-ticket') as HTMLInputElement
    expect(ticketInput.value).toBe('78000')
  })
})
