import { useState, useRef, useEffect, useCallback } from 'react'
import type { Agent, AgentMode } from '../agents'
import { MODE_LABELS, MODE_PREFIXES, MODE_DESCRIPTIONS } from '../agents'
import type { Message } from '../claudeApi'
import { streamCompletion } from '../claudeApi'

interface Props {
  agent: Agent
  apiKey: string
  onBack: () => void
}

export function AgentChat({ agent, apiKey, onBack }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [mode, setMode] = useState<AgentMode>('default')
  const [error, setError] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const abortRef = useRef<boolean>(false)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = useCallback(
    async (text: string) => {
      if (!text.trim() || isStreaming || !apiKey) return

      const prefix = MODE_PREFIXES[mode]
      const userContent = prefix + text.trim()

      const newMessages: Message[] = [...messages, { role: 'user', content: userContent }]
      setMessages(newMessages)
      setInput('')
      setError(null)
      setIsStreaming(true)
      abortRef.current = false

      // Append a placeholder for the assistant response
      setMessages((prev) => [...prev, { role: 'assistant', content: '' }])

      let accumulated = ''
      await streamCompletion(apiKey, agent.systemPrompt, newMessages, {
        onChunk: (chunk) => {
          if (abortRef.current) return
          accumulated += chunk
          setMessages((prev) => {
            const updated = [...prev]
            updated[updated.length - 1] = { role: 'assistant', content: accumulated }
            return updated
          })
        },
        onDone: () => {
          setIsStreaming(false)
        },
        onError: (err) => {
          setError(err)
          setIsStreaming(false)
          // Remove the empty assistant placeholder on error
          setMessages((prev) => {
            const updated = [...prev]
            if (updated[updated.length - 1]?.content === '') {
              updated.pop()
            }
            return updated
          })
        },
      })
    },
    [messages, isStreaming, apiKey, mode, agent.systemPrompt],
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  const handleExampleClick = (cmd: string) => {
    setInput(cmd)
    textareaRef.current?.focus()
  }

  const clearChat = () => {
    abortRef.current = true
    setMessages([])
    setIsStreaming(false)
    setError(null)
  }

  const hasMessages = messages.length > 0

  return (
    <div className="agent-chat-layout">
      {/* Header */}
      <div className="agent-chat-header">
        <div className="agent-chat-header-left">
          <button className="btn-back" onClick={onBack}>
            ← Back
          </button>
          <span className="agent-chat-icon" style={{ color: agent.color }}>
            {agent.icon}
          </span>
          <div>
            <div className="agent-chat-name">{agent.name}</div>
            <div className="agent-chat-tagline">{agent.tagline}</div>
          </div>
        </div>
        <div className="agent-chat-header-right">
          {agent.modes && agent.modes.length > 1 && (
            <div className="mode-selector">
              <label className="mode-selector-label">Mode:</label>
              <select
                className="mode-select"
                value={mode}
                onChange={(e) => setMode(e.target.value as AgentMode)}
              >
                {agent.modes.map((m) => (
                  <option key={m} value={m} title={MODE_DESCRIPTIONS[m]}>
                    {MODE_LABELS[m]}
                  </option>
                ))}
              </select>
            </div>
          )}
          {hasMessages && (
            <button className="btn-ghost btn-sm" onClick={clearChat}>
              Clear chat
            </button>
          )}
        </div>
      </div>

      {/* Chat area */}
      <div className="agent-chat-body">
        {!hasMessages ? (
          <div className="agent-welcome">
            <div className="agent-welcome-icon" style={{ color: agent.color }}>
              {agent.icon}
            </div>
            <h2 className="agent-welcome-name">{agent.name}</h2>
            <p className="agent-welcome-desc">{agent.description}</p>

            {agent.modes && agent.modes.length > 1 && mode !== 'default' && (
              <div className="mode-active-badge" style={{ borderColor: agent.color }}>
                <strong>{MODE_LABELS[mode]}:</strong> {MODE_DESCRIPTIONS[mode]}
              </div>
            )}

            <div className="example-commands">
              <div className="example-commands-label">Example commands</div>
              <div className="example-commands-list">
                {agent.exampleCommands.map((cmd, i) => (
                  <button
                    key={i}
                    className="example-command-btn"
                    onClick={() => handleExampleClick(cmd)}
                    disabled={!apiKey}
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div className="capability-list">
              <div className="capability-list-label">Capabilities</div>
              <ul>
                {agent.capabilities.map((cap, i) => (
                  <li key={i} className="capability-item">
                    <span className="capability-dot" style={{ background: agent.color }} />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>

            {!apiKey && (
              <div className="no-api-notice">
                Configure your Claude API key above to start chatting.
              </div>
            )}
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message-row ${msg.role === 'user' ? 'message-user' : 'message-assistant'}`}
              >
                <div className="message-role-label">
                  {msg.role === 'user' ? 'You' : agent.name}
                </div>
                <div className="message-bubble">
                  {msg.content ? (
                    <MessageContent content={msg.content} />
                  ) : (
                    <span className="typing-indicator">
                      <span />
                      <span />
                      <span />
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="chat-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Input area */}
      <div className="agent-chat-input-area">
        <div className="agent-chat-input-wrapper">
          <textarea
            ref={textareaRef}
            className="agent-chat-textarea"
            placeholder={
              !apiKey
                ? 'Add your Claude API key above to begin...'
                : `Message ${agent.name}... (Enter to send, Shift+Enter for new line)`
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={!apiKey || isStreaming}
            rows={3}
          />
          <button
            className="btn-send"
            style={{ background: agent.color }}
            onClick={() => send(input)}
            disabled={!input.trim() || !apiKey || isStreaming}
          >
            {isStreaming ? '...' : 'Send'}
          </button>
        </div>
        <div className="input-hint">
          Powered by Claude claude-sonnet-4-6 · InfraStack AI Development Office
        </div>
      </div>
    </div>
  )
}

function MessageContent({ content }: { content: string }) {
  // Simple markdown-like rendering: code blocks, bold, bullet lists
  const lines = content.split('\n')

  return (
    <div className="message-content">
      {lines.map((line, i) => {
        if (line.startsWith('```')) return <hr key={i} className="code-divider" />
        if (line.startsWith('# '))
          return (
            <h3 key={i} className="msg-h1">
              {line.slice(2)}
            </h3>
          )
        if (line.startsWith('## '))
          return (
            <h4 key={i} className="msg-h2">
              {line.slice(3)}
            </h4>
          )
        if (line.startsWith('### '))
          return (
            <h5 key={i} className="msg-h3">
              {line.slice(4)}
            </h5>
          )
        if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* '))
          return (
            <div key={i} className="msg-bullet">
              <span className="msg-bullet-dot">·</span>
              <span>{renderInline(line.slice(2))}</span>
            </div>
          )
        if (/^\d+[\.\)]\s/.test(line))
          return (
            <div key={i} className="msg-numbered">
              {renderInline(line)}
            </div>
          )
        if (line.trim() === '') return <div key={i} className="msg-spacer" />
        return (
          <p key={i} className="msg-p">
            {renderInline(line)}
          </p>
        )
      })}
    </div>
  )
}

function renderInline(text: string): React.ReactNode {
  // Bold: **text** or __text__
  const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('__') && part.endsWith('__'))
      return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}
