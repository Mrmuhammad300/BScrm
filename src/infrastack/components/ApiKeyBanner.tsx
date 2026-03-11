import { useState } from 'react'

interface Props {
  apiKey: string
  onSave: (key: string) => void
}

export function ApiKeyBanner({ apiKey, onSave }: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(apiKey)

  if (apiKey && !editing) {
    return (
      <div className="api-key-banner api-key-set">
        <span className="api-key-status-dot" />
        <span>Claude API connected</span>
        <button className="api-key-change-btn" onClick={() => { setDraft(apiKey); setEditing(true) }}>
          Change key
        </button>
      </div>
    )
  }

  return (
    <div className="api-key-banner api-key-missing">
      <div className="api-key-banner-inner">
        <div>
          <strong>Claude API key required</strong>
          <span className="api-key-hint">
            {' '}— Enter your Anthropic API key to activate all 5 InfraStack agents.
            Keys are stored locally in your browser.
          </span>
        </div>
        <div className="api-key-input-row">
          <input
            type="password"
            className="api-key-input"
            placeholder="sk-ant-api03-..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && draft.trim()) {
                onSave(draft.trim())
                setEditing(false)
              }
            }}
          />
          <button
            className="btn-primary"
            disabled={!draft.trim()}
            onClick={() => {
              onSave(draft.trim())
              setEditing(false)
            }}
          >
            Save Key
          </button>
          {editing && (
            <button
              className="btn-ghost"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
