export type Question = {
  prompt: string
  options: string[]
  answer: number
}

export type Team = {
  name: string
  color: string
  score: number
  position: number
}

export const TEAM_COLORS = ['#3b5bdb', '#e8590c', '#2b9348', '#ae3ec9', '#0c8599']
export const MIN_TEAMS = 2
export const MAX_TEAMS = TEAM_COLORS.length
export const BOARD_TILES = 20
export const POINTS_PER_CORRECT = 10
export const DURATIONS = [5, 10, 15, 20]
export const DEFAULT_DURATION = 10

const RAW: [string, string[], number][] = [
  ["What happens to the double support phase when walking speed increases until running begins?",["It increases gradually.","It remains unchanged.","It reaches zero and then becomes negative.","It changes into single limb support"],2],
  ["Which of the following correctly defines a running stride cycle?",["The movement between two consecutive contacts of opposite feet.","All motions between two consecutive foot-ground contacts of the same foot.","The period between heel off and toe off.","The period of one complete swing phase."],1],
  ["During running, initial contact may occur at which part of the foot?",["Rearfoot only.","Forefoot only.","Midfoot only.","Rearfoot, midfoot, or forefoot."],3],
  ["Compared with a rearfoot striker, a forefoot striker typically demonstrates:",["Greater ankle dorsiflexion and knee extension.","Greater ankle plantar flexion and knee flexion.","Less ankle plantar flexion and knee flexion.","Greater knee extension and ankle plantar flexion."],1],
  ["Approximately what percentage of distance runners use a rearfoot strike?",["40–50%.","60–70%.","88–95%.","20–30%."],2],
  ["As running speed progressively increases, what happens to stride length and stride time?",["Both increase.","Both decrease.","Stride length increases while stride time decreases.","Stride length decreases while stride time increases."],2],
  ["A runner changes their pace from 6 min/km to 5 min/km. What does this indicate?",["Running speed has decreased.","Running speed has increased.","Stride length has necessarily decreased.","Cadence has necessarily decreased."],1],
  ["Which of the following parameters decreases as running speed increases?",["Cadence.","Stride length.","Step length.","Stance time."],3],
  ["Which combination of changes is expected with increasing running speed?",["Increased toe-out angle and stride width.","Decreased step length and cadence.","Decreased stance time and stride time.","Increased double limb support time and stance time."],2],
  ["What is the approximate stance phase duration during a running stride cycle?",["20%.","40%.","60%.","80%."],1],
  ["Which statement best describes ground contact during running?",["Both limbs are always in contact with the ground.","Both limbs have prolonged double support.","Only one limb at most is in contact with the ground at any instant.","At least one limb must remain in contact throughout the cycle."],2],
  ["The two float periods during running occur:",["During mid stance and heel off.","At the beginning and end of the swing phase.","Only during stance phase.","Between mid stance and toe off."],1],
  ["What is the primary reason for the increase in swing phase duration associated with increased running speed?",["Increased loading response duration.","Increased time spent in float.","Increased double support time.","Increased heel contact duration."],1],
  ["At what percentage of the stride cycle does mid stance approximately occur?",["10%.","20%.","40%.","70%."],1],
  ["During mid stance, the body’s center of mass is:",["Behind the supporting limb.","Directly over the support limb.","In front of both lower limbs.","Above the swing limb only."],1],
  ["According to the lecture, heel off occurs approximately at:",["10–15% of the stride cycle.","22–27% of the stride cycle.","40–50% of the stride cycle.","70–80% of the stride cycle."],1],
  ["Which event marks the end of the stance phase and the beginning of the swing phase?",["Initial contact.","Mid stance.","Heel off.","Toe off."],3],
  ["During which period does the limb gradually accept and absorb the body’s weight?",["Late swing.","Loading response.","Mid swing.","Float."],1],
  ["A runner has just completed toe off and is moving toward mid swing. Which period is occurring?",["Late swing.","Pre swing.","Early swing.","Loading response."],2],
  ["During late swing, the runner is in which part of the stride cycle?",["From initial contact to maximum knee flexion.","From toe off to mid swing.","From mid swing to the subsequent initial contact.","From heel off to toe off."],2],
]

export const QUESTIONS: Question[] = RAW.map(([prompt, options, answer]) => ({ prompt, options, answer }))

export function shuffledQuestionOrder(): number[] {
  return QUESTIONS.map((_, i) => i).sort(() => Math.random() - 0.5)
}

export function formatTime(seconds: number): string {
  const s = Math.max(seconds, 0)
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')
}
