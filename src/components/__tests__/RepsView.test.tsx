import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RepsView } from '../reps/RepsView'

describe('RepsView', () => {
  it('renders the reps view', () => {
    render(<RepsView />)
    expect(screen.getByTestId('reps-view')).toBeInTheDocument()
    expect(screen.getByText('Reps')).toBeInTheDocument()
  })

  it('renders all rep cards', () => {
    render(<RepsView />)
    expect(screen.getByTestId('rep-card-R-001')).toBeInTheDocument()
    expect(screen.getByTestId('rep-card-R-002')).toBeInTheDocument()
    expect(screen.getByTestId('rep-card-R-003')).toBeInTheDocument()
  })

  it('displays rep names', () => {
    render(<RepsView />)
    expect(screen.getByText('Marcus Johnson')).toBeInTheDocument()
    expect(screen.getByText('Sarah Chen')).toBeInTheDocument()
    expect(screen.getByText('Alex Rivera')).toBeInTheDocument()
  })

  it('displays rep regions', () => {
    render(<RepsView />)
    expect(screen.getByText('Midwest')).toBeInTheDocument()
    expect(screen.getByText('Northeast')).toBeInTheDocument()
    expect(screen.getByText('Southeast')).toBeInTheDocument()
  })

  it('shows summary stats in subtitle', () => {
    render(<RepsView />)
    const subtitle = screen.getByText(/3 reps/)
    expect(subtitle).toBeInTheDocument()
  })

  it('displays avatar initials', () => {
    render(<RepsView />)
    expect(screen.getByText('MJ')).toBeInTheDocument()
    expect(screen.getByText('SC')).toBeInTheDocument()
    expect(screen.getByText('AR')).toBeInTheDocument()
  })
})
