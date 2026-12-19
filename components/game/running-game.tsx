'use client'

import { useEffect, useState } from 'react'
import {
  BOARD_TILES,
  POINTS_PER_CORRECT,
  QUESTIONS,
  TEAM_COLORS,
  formatTime,
  shuffledQuestionOrder,
  type Team,
} from '@/lib/game-data'
import { SetupScreen } from './setup-screen'
import { GameBoard } from './game-board'
import { QuestionCard } from './question-card'
import { Scoreboard } from './scoreboard'
import { EndScreen } from './end-screen'

type Phase = 'setup' | 'playing' | 'ended'

export function RunningGame() {
  const [phase, setPhase] = useState<Phase>('setup')
  const [teams, setTeams] = useState<Team[]>([])
  const [order, setOrder] = useState<number[]>([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [currentTeam, setCurrentTeam] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(0)

  useEffect(() => {
    if (phase !== 'playing') return
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'playing' && secondsLeft <= 0) setPhase('ended')
  }, [phase, secondsLeft])

  function addTeam(name: string) {
    setTeams((prev) => [...prev, { name, color: TEAM_COLORS[prev.length], score: 0, position: 0 }])
  }

  function start(minutes: number) {
    setOrder(shuffledQuestionOrder())
    setSecondsLeft(minutes * 60)
    setQuestionIndex(0)
    setCurrentTeam(0)
    setPicked(null)
    setPhase('playing')
  }

  function pick(index: number) {
    if (picked !== null) return
    setPicked(index)
    if (index === QUESTIONS[order[questionIndex]].answer) {
      setTeams((prev) =>
        prev.map((t, i) =>
          i === currentTeam
            ? { ...t, score: t.score + POINTS_PER_CORRECT, position: Math.min(BOARD_TILES, t.position + 1) }
            : t,
        ),
      )
    }
  }

  function next() {
    const nextIndex = questionIndex + 1
    if (nextIndex >= QUESTIONS.length) {
      setPhase('ended')
      return
    }
    setQuestionIndex(nextIndex)
    setCurrentTeam((c) => (c + 1) % teams.length)
    setPicked(null)
  }

  function playAgain() {
    setTeams([])
    setPhase('setup')
  }

  if (phase === 'setup') {
    return <SetupScreen teams={teams} onAddTeam={addTeam} onStart={start} />
  }

  if (phase === 'ended') {
    return <EndScreen teams={teams} onPlayAgain={playAgain} />
  }

  const team = teams[currentTeam]

  return (
    <section>
      <div className="card bar">
        <div>
          <span className="mu">Time left</span>
          <div id="timer" className={secondsLeft <= 30 ? 'low' : ''} role="timer">
            {formatTime(secondsLeft)}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="mu">Now playing</span>
          <div style={{ color: team.color, fontWeight: 700, fontSize: '1.2rem' }}>{team.name}</div>
        </div>
      </div>
      <GameBoard teams={teams} />
      <QuestionCard
        question={QUESTIONS[order[questionIndex]]}
        number={questionIndex + 1}
        total={QUESTIONS.length}
        picked={picked}
        isLast={questionIndex + 1 >= QUESTIONS.length}
        onPick={pick}
        onNext={next}
      />
      <Scoreboard teams={teams} />
    </section>
  )
}
