import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { AppShell } from '../layout/AppShell'

describe('AppShell', () => {
  it('renders the app shell with sidebar', () => {
    render(
      <AppShell activeView="deals" onNavigate={vi.fn()}>
        <div>Content</div>
      </AppShell>,
    )
    expect(screen.getByTestId('app-shell')).toBeInTheDocument()
    expect(screen.getByTestId('sidebar')).toBeInTheDocument()
  })

  it('renders brand name', () => {
    render(
      <AppShell activeView="deals" onNavigate={vi.fn()}>
        <div>Content</div>
      </AppShell>,
    )
    expect(screen.getByText('BScrm')).toBeInTheDocument()
    expect(screen.getByText('Backoffice')).toBeInTheDocument()
  })

  it('renders navigation items', () => {
    render(
      <AppShell activeView="deals" onNavigate={vi.fn()}>
        <div>Content</div>
      </AppShell>,
    )
    expect(screen.getByTestId('nav-deals')).toBeInTheDocument()
    expect(screen.getByTestId('nav-reps')).toBeInTheDocument()
    expect(screen.getByTestId('nav-calculator')).toBeInTheDocument()
  })

  it('highlights active nav item', () => {
    render(
      <AppShell activeView="deals" onNavigate={vi.fn()}>
        <div>Content</div>
      </AppShell>,
    )
    const dealsNav = screen.getByTestId('nav-deals')
    expect(dealsNav.classList.contains('nav-item-active')).toBe(true)
  })

  it('calls onNavigate when nav item is clicked', () => {
    const onNavigate = vi.fn()
    render(
      <AppShell activeView="deals" onNavigate={onNavigate}>
        <div>Content</div>
      </AppShell>,
    )

    fireEvent.click(screen.getByTestId('nav-reps'))
    expect(onNavigate).toHaveBeenCalledWith('reps')

    fireEvent.click(screen.getByTestId('nav-calculator'))
    expect(onNavigate).toHaveBeenCalledWith('calculator')
  })

  it('renders children content', () => {
    render(
      <AppShell activeView="deals" onNavigate={vi.fn()}>
        <div data-testid="child-content">Hello World</div>
      </AppShell>,
    )
    expect(screen.getByTestId('child-content')).toBeInTheDocument()
  })
})
