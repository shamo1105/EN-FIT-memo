import { exerciseById } from "@/data/mock"
import type { ExerciseLog, SetLog, WorkoutLog } from "@/data/types"

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"] as const

export function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`)
  return `${d.getMonth() + 1}/${d.getDate()}`
}

export function formatWeekday(iso: string) {
  const d = new Date(`${iso}T00:00:00`)
  return WEEKDAYS[d.getDay()]
}

/** 1セットを短く（45kg × 8 / 15回 / 32分） */
export function formatSet(set: SetLog) {
  if (set.minutes != null) return `${set.minutes}分`
  if (set.weight != null && set.reps != null) return `${set.weight}kg × ${set.reps}`
  if (set.reps != null) return `${set.reps}回`
  return "—"
}

/** 一番重い（長い）セット＝その日の代表値 */
export function topSet(sets: SetLog[]): SetLog | undefined {
  if (sets.length === 0) return undefined
  return [...sets].sort((a, b) => {
    const av = a.weight ?? a.minutes ?? a.reps ?? 0
    const bv = b.weight ?? b.minutes ?? b.reps ?? 0
    return bv - av
  })[0]
}

/** タイムライン1行に出す「種目名 代表セット / nセット」 */
export function summarizeExercise(log: ExerciseLog) {
  const ex = exerciseById(log.exerciseId)
  const top = topSet(log.sets)
  return {
    name: ex?.name ?? log.exerciseId,
    category: ex?.category,
    top: top ? formatSet(top) : "—",
    setCount: log.sets.length,
  }
}

/** 総ボリューム（kg×回の合計）。数字の伸びを1つだけ見せるために使う */
export function totalVolume(log: WorkoutLog) {
  return log.exercises.reduce(
    (sum, e) =>
      sum +
      e.sets.reduce((s, set) => s + (set.weight ?? 0) * (set.reps ?? 0), 0),
    0
  )
}

export function monthOf(iso: string) {
  return iso.slice(0, 7)
}
