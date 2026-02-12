import type { ReactNode } from 'react'

type View = 'deals' | 'reps' | 'calculator'

interface Props {
  activeView: View
  onNavigate: (view: View) => void
  children: ReactNode
}

export function AppShell({ activeView, onNavigate, children }: Props) {
  return (
    <div className="app-shell" data-testid="app-shell">
      <nav className="sidebar" data-testid="sidebar">
        <div className="sidebar-brand">
          <h1>BScrm</h1>
          <span className="sidebar-brand-sub">Backoffice</span>
        </div>

        <ul className="sidebar-nav">
          <NavItem
            label="Deals"
            active={activeView === 'deals'}
            onClick={() => onNavigate('deals')}
          />
          <NavItem
            label="Reps"
            active={activeView === 'reps'}
            onClick={() => onNavigate('reps')}
          />
          <NavItem
            label="Calculator"
            active={activeView === 'calculator'}
            onClick={() => onNavigate('calculator')}
          />
        </ul>
      </nav>

      <main className="main-content">{children}</main>
    </div>
  )
}

function NavItem({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <li>
      <button
        className={`nav-item ${active ? 'nav-item-active' : ''}`}
        onClick={onClick}
        data-testid={`nav-${label.toLowerCase()}`}
      >
        {label}
      </button>
    </li>
  )
}
