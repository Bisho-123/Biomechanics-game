'use client'

import { useState } from 'react'
import { DEFAULT_DURATION, DURATIONS, MAX_TEAMS, MIN_TEAMS, type Team } from '@/lib/game-data'

type Props = {
  teams: Team[]
  onAddTeam: (name: string) => void
  onStart: (minutes: number) => void
}

export function SetupScreen({ teams, onAddTeam, onStart }: Props) {
  const [name, setName] = useState('')
  const [minutes, setMinutes] = useState(DEFAULT_DURATION)
  const [showError, setShowError] = useState(false)

  function addTeam() {
    const value = name.trim()
    if (!value || teams.length >= MAX_TEAMS) return
    onAddTeam(value)
    setName('')
  }

  function start() {
    if (teams.length < MIN_TEAMS) {
      setShowError(true)
      return
    }
    onStart(minutes)
  }

  return (
    <section>
      <div className="card">
        <h2>1. Create your teams</h2>
        <div className="row">
          <label htmlFor="tn" className="sr-only">
            Team name
          </label>
          <input
            id="tn"
            placeholder="Team name"
            maxLength={20}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              if (e.key === 'Enter') addTeam()
            }}
          />
          <button type="button" className="p" onClick={addTeam}>
            + Create Team
          </button>
        </div>
        <div style={{ marginTop: 8 }}>
          {teams.map((t) => (
            <span key={t.color} className="chip" style={{ borderColor: t.color, color: t.color }}>
              {t.name}
            </span>
          ))}
          {showError && teams.length < MIN_TEAMS && (
            <div className="mu" role="alert" style={{ color: 'var(--no)' }}>
              Create at least 2 teams.
            </div>
          )}
        </div>
        <div className="mu">2 to 5 teams. Each correct answer = 10 points and one step forward.</div>
      </div>
      <div className="card">
        <h2>
          <label htmlFor="dur">2. Game duration</label>
        </h2>
        <select id="dur" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
          {DURATIONS.map((m) => (
            <option key={m} value={m}>
              {m} minutes
            </option>
          ))}
        </select>
      </div>
      <button type="button" className="p" onClick={start} style={{ width: '100%', padding: 14 }}>
        Start Game
      </button>
    </section>
  )
}
