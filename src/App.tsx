import { useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import { DealsView } from './components/deals/DealsView'
import { RepsView } from './components/reps/RepsView'
import { InstallCostCalculator } from './components/calculator/InstallCostCalculator'
import { InfraStackHub } from './infrastack/components/InfraStackHub'

type View = 'deals' | 'reps' | 'calculator' | 'infrastack'

function App() {
  const [activeView, setActiveView] = useState<View>('deals')

  return (
    <AppShell activeView={activeView} onNavigate={setActiveView}>
      {activeView === 'deals' && <DealsView />}
      {activeView === 'reps' && <RepsView />}
      {activeView === 'calculator' && (
        <div className="view-container">
          <div className="view-header">
            <div>
              <h1 className="view-title">Install Cost Calculator</h1>
              <p className="view-subtitle">Standalone cost modeling tool</p>
            </div>
          </div>
          <InstallCostCalculator />
        </div>
      )}
      {activeView === 'infrastack' && <InfraStackHub />}
    </AppShell>
  )
}

export default App
