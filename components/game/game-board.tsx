import { BOARD_TILES, type Team } from '@/lib/game-data'

export function GameBoard({ teams }: { teams: Team[] }) {
  return (
    <div className="card">
      <div className="board" role="list" aria-label="Game board">
        <div className="t on" role="listitem">
          <b>START</b>
        </div>
        {Array.from({ length: BOARD_TILES }, (_, idx) => {
          const tile = idx + 1
          const here = teams.filter((t) => t.position === tile)
          return (
            <div key={tile} className="t" role="listitem" aria-label={`Tile ${tile}${here.length ? `: ${here.map((t) => t.name).join(', ')}` : ''}`}>
              <b>{tile}</b>
              <div className="tk">
                {here.map((t) => (
                  <i key={t.color} style={{ background: t.color }} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
