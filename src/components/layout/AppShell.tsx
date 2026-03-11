import type { ReactNode } from 'react'

type View = 'deals' | 'reps' | 'calculator' | 'infrastack'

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
          <li className="sidebar-nav-divider" />
          <NavItem
            label="InfraStack AI"
            active={activeView === 'infrastack'}
            onClick={() => onNavigate('infrastack')}
            accent
          />
        </ul>

        <div className="sidebar-footer">
          <span className="sidebar-footer-text">AI Development Office</span>
        </div>
      </nav>

      <main className="main-content">{children}</main>
    </div>
  )
}

function NavItem({
  label,
  active,
  onClick,
  accent,
}: {
  label: string
  active: boolean
  onClick: () => void
  accent?: boolean
}) {
  return (
    <li>
      <button
        className={`nav-item ${active ? 'nav-item-active' : ''} ${accent && !active ? 'nav-item-accent' : ''}`}
        onClick={onClick}
        data-testid={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {label}
      </button>
    </li>
  )
}
