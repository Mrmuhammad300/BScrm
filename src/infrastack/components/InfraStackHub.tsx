import { useState } from 'react'
import { AGENTS } from '../agents'
import type { Agent } from '../agents'
import { AgentChat } from './AgentChat'
import { ApiKeyBanner } from './ApiKeyBanner'
import { useApiKey } from '../useApiKey'

export function InfraStackHub() {
  const { apiKey, setApiKey } = useApiKey()
  const [activeAgent, setActiveAgent] = useState<Agent | null>(null)

  if (activeAgent) {
    return (
      <div className="infrastack-fullpage">
        <ApiKeyBanner apiKey={apiKey} onSave={setApiKey} />
        <AgentChat agent={activeAgent} apiKey={apiKey} onBack={() => setActiveAgent(null)} />
      </div>
    )
  }

  return (
    <div className="view-container infrastack-hub">
      <ApiKeyBanner apiKey={apiKey} onSave={setApiKey} />

      <div className="view-header infrastack-hub-header">
        <div>
          <h1 className="view-title">InfraStack AI Office</h1>
          <p className="view-subtitle">
            5-agent AI development office for infrastructure, energy, and real estate deals
          </p>
        </div>
        <div className="infrastack-badge">
          <span className="infrastack-badge-text">AI Development Office</span>
        </div>
      </div>

      {/* Workflow diagram */}
      <div className="workflow-strip">
        <div className="workflow-step">
          <span className="workflow-num">1</span>
          <span className="workflow-label">Command Center</span>
          <span className="workflow-sub">Capture & organize</span>
        </div>
        <div className="workflow-arrow">→</div>
        <div className="workflow-step">
          <span className="workflow-num">2</span>
          <span className="workflow-label">Deal Screening</span>
          <span className="workflow-sub">Go / No-Go</span>
        </div>
        <div className="workflow-arrow">→</div>
        <div className="workflow-step">
          <span className="workflow-num">3</span>
          <span className="workflow-label">InfraStack</span>
          <span className="workflow-sub">Structure the deal</span>
        </div>
        <div className="workflow-arrow">→</div>
        <div className="workflow-step">
          <span className="workflow-num">4</span>
          <span className="workflow-label">JV Architect</span>
          <span className="workflow-sub">Partner & control</span>
        </div>
        <div className="workflow-arrow">→</div>
        <div className="workflow-step">
          <span className="workflow-num">5</span>
          <span className="workflow-label">Memo Writer</span>
          <span className="workflow-sub">Capital package</span>
        </div>
      </div>

      {/* Agent cards */}
      <div className="agent-cards-grid">
        {AGENTS.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            hasApiKey={!!apiKey}
            onLaunch={() => setActiveAgent(agent)}
          />
        ))}
      </div>

      {/* Quick reference */}
      <div className="quick-reference">
        <div className="qr-header">
          <h3 className="qr-title">Quick Reference — Example Commands</h3>
          <p className="qr-sub">Click any command to launch the agent with that input</p>
        </div>
        <div className="qr-grid">
          <QuickCmd
            icon="🏗️"
            color="#6366f1"
            label="Build capital stack for a 6 MW waste-to-energy + microgrid campus"
            agentId="infrastack"
            agents={AGENTS}
            onLaunch={setActiveAgent}
            hasApiKey={!!apiKey}
          />
          <QuickCmd
            icon="📄"
            color="#3b82f6"
            label="Write institutional investor memo for the Port Allen cold storage campus"
            agentId="memo_writer"
            agents={AGENTS}
            onLaunch={setActiveAgent}
            hasApiKey={!!apiKey}
          />
          <QuickCmd
            icon="🔍"
            color="#f59e0b"
            label="Score this deal like an infrastructure fund and identify bankability gaps"
            agentId="deal_screening"
            agents={AGENTS}
            onLaunch={setActiveAgent}
            hasApiKey={!!apiKey}
          />
          <QuickCmd
            icon="🤝"
            color="#22c55e"
            label="Structure Sundial Solar consortium co-development framework"
            agentId="jv_architect"
            agents={AGENTS}
            onLaunch={setActiveAgent}
            hasApiKey={!!apiKey}
          />
          <QuickCmd
            icon="⚡"
            color="#a855f7"
            label="Give me next 10 priority actions across all active EnerGenius projects"
            agentId="command_center"
            agents={AGENTS}
            onLaunch={setActiveAgent}
            hasApiKey={!!apiKey}
          />
          <QuickCmd
            icon="🏗️"
            color="#6366f1"
            label="Map entity structure: HoldCo / InfraCo / OpCo / EnergyCo for Mound Bayou"
            agentId="infrastack"
            agents={AGENTS}
            onLaunch={setActiveAgent}
            hasApiKey={!!apiKey}
          />
        </div>
      </div>
    </div>
  )
}

function AgentCard({
  agent,
  hasApiKey,
  onLaunch,
}: {
  agent: Agent
  hasApiKey: boolean
  onLaunch: () => void
}) {
  return (
    <div className="agent-card" style={{ '--agent-color': agent.color } as React.CSSProperties}>
      <div className="agent-card-top">
        <div className="agent-card-icon-wrap">
          <span className="agent-card-icon">{agent.icon}</span>
        </div>
        <div className="agent-card-meta">
          <div className="agent-card-name">{agent.name}</div>
          <div className="agent-card-tagline">{agent.tagline}</div>
        </div>
      </div>
      <p className="agent-card-desc">{agent.description}</p>
      <ul className="agent-card-caps">
        {agent.capabilities.slice(0, 4).map((cap, i) => (
          <li key={i}>
            <span className="cap-dot" style={{ background: agent.color }} />
            {cap}
          </li>
        ))}
        {agent.capabilities.length > 4 && (
          <li className="cap-more">+{agent.capabilities.length - 4} more</li>
        )}
      </ul>
      {agent.modes && agent.modes.length > 1 && (
        <div className="agent-card-modes">
          {agent.modes.slice(1).map((m) => (
            <span key={m} className="mode-chip">
              {m === 'investor'
                ? 'Investor'
                : m === 'developer'
                  ? 'Developer'
                  : m === 'capital_raise'
                    ? 'Capital Raise'
                    : 'Deal Screen'}
            </span>
          ))}
        </div>
      )}
      <button
        className="agent-card-launch"
        style={{ background: agent.color }}
        onClick={onLaunch}
        disabled={!hasApiKey}
      >
        {hasApiKey ? `Launch ${agent.name.split(' ')[0]}` : 'Add API Key First'}
      </button>
    </div>
  )
}

function QuickCmd({
  icon,
  color,
  label,
  agentId,
  agents,
  onLaunch,
  hasApiKey,
}: {
  icon: string
  color: string
  label: string
  agentId: string
  agents: Agent[]
  onLaunch: (agent: Agent) => void
  hasApiKey: boolean
}) {
  const agent = agents.find((a) => a.id === agentId)
  if (!agent) return null
  return (
    <button
      className="qr-cmd"
      style={{ borderColor: color + '40' }}
      onClick={() => {
        if (hasApiKey) onLaunch(agent)
      }}
      disabled={!hasApiKey}
    >
      <span className="qr-cmd-icon">{icon}</span>
      <span className="qr-cmd-text">{label}</span>
    </button>
  )
}
