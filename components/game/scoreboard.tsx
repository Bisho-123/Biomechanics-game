import type { Team } from '@/lib/game-data'

export function Scoreboard({ teams }: { teams: Team[] }) {
  return (
    <div className="card">
      <h2>Scoreboard</h2>
      {teams.map((t) => (
        <div key={t.color} className="sc">
          <span style={{ color: t.color, fontWeight: 700 }}>● {t.name}</span>
          <b>{t.score} pts</b>
        </div>
      ))}
    </div>
  )
}
