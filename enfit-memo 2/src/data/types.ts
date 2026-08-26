/** EN:FIT MEMO — ドメイン型定義
 *  今フェーズは表示のみ。永続化・API は次フェーズ。
 */

/** 種目のカテゴリ（種目リストの並びもこの順） */
export const EXERCISE_CATEGORIES = [
  "胸",
  "背中",
  "脚",
  "肩",
  "腕",
  "体幹",
  "有酸素",
] as const

export type ExerciseCategory = (typeof EXERCISE_CATEGORIES)[number]

/** 入力の型。種目ごとに聞く項目が変わる */
export type ExerciseInputKind = "weightReps" | "bodyweightReps" | "duration"

export type Exercise = {
  id: string
  name: string
  category: ExerciseCategory
  input: ExerciseInputKind
  /** EN:FIT のプログラムに含まれる推奨種目かどうか */
  enfitPick?: boolean
}

/** 1セット分 */
export type SetLog = {
  /** kg。自重種目・有酸素では未使用 */
  weight?: number
  /** 回。有酸素では未使用 */
  reps?: number
  /** 分。有酸素・体幹の時間種目で使用 */
  minutes?: number
}

export type ExerciseLog = {
  exerciseId: string
  sets: SetLog[]
}

/** 記録の出どころ。タイムラインのバッジはこれで出し分ける */
export type LogSource = "session" | "self"

export type WorkoutLog = {
  id: string
  /** YYYY-MM-DD */
  date: string
  source: LogSource
  /** その日の見出し（例: 下半身デー） */
  title: string
  /** source === "session" のとき担当トレーナー */
  trainer?: string
  exercises: ExerciseLog[]
  /** 会員本人のメモ */
  memo?: string
  /** トレーナーからの一言（session のみ） */
  trainerComment?: string
}

export type PhotoAngle = "front" | "side" | "back"

export type ProgressPhoto = {
  angle: PhotoAngle
  beforeSrc: string
  beforeDate: string
  latestSrc: string
  latestDate: string
}

export type Member = {
  name: string
  program: string
  /** プログラム開始日 YYYY-MM-DD */
  startDate: string
  /** プログラム日数 */
  programDays: number
  /** 経過日数 */
  elapsedDays: number
  monthlyCount: number
  monthlyGoal: number
  streakWeeks: number
  nextSessionAt?: string
  trainer: string
}
