import type { Team } from '@/lib/game-data'

export function EndScreen({ teams, onPlayAgain }: { teams: Team[]; onPlayAgain: () => void }) {
  const ranked = [...teams].sort((a, b) => b.score - a.score)
  const tie = ranked[1] !== undefined && ranked[1].score === ranked[0].score

  return (
    <section>
      <div className="card">
        <h2>{tie ? '🤝 It’s a tie!' : `🏆 ${ranked[0].name} wins!`}</h2>
        <div>
          {ranked.map((t, i) => (
            <div key={t.color} className="sc">
              <span style={{ color: t.color, fontWeight: 700 }}>
                {i + 1}. {t.name}
              </span>
              <b>{t.score} pts</b>
            </div>
          ))}
        </div>
        <button type="button" className="p" onClick={onPlayAgain} style={{ marginTop: 12 }}>
          Play again
        </button>
      </div>
    </section>
  )
}
