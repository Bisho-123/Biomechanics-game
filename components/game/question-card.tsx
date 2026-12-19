import type { Question } from '@/lib/game-data'

type Props = {
  question: Question
  number: number
  total: number
  picked: number | null
  isLast: boolean
  onPick: (index: number) => void
  onNext: () => void
}

export function QuestionCard({ question, number, total, picked, isLast, onPick, onNext }: Props) {
  const answered = picked !== null
  const correct = picked === question.answer

  return (
    <div className="card">
      <div className="mu">
        Question {number} of {total}
      </div>
      <h2>{question.prompt}</h2>
      <div>
        {question.options.map((option, i) => {
          let state = ''
          if (answered) {
            if (i === question.answer) state = ' ok'
            else if (i === picked) state = ' no'
          }
          return (
            <button key={i} type="button" className={`opt${state}`} onClick={() => !answered && onPick(i)}>
              {'ABCD'[i]}. {option}
            </button>
          )
        })}
      </div>
      <div className="mu" aria-live="polite">
        {answered && (correct ? '✅ Correct! +10 points and one step forward.' : '❌ Not quite. The correct answer is highlighted.')}
      </div>
      {answered && (
        <button type="button" className="p" onClick={onNext}>
          {isLast ? 'Finish game' : 'Next team ➜'}
        </button>
      )}
    </div>
  )
}
