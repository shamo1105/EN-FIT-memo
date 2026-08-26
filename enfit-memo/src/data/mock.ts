import type {
  Exercise,
  Member,
  ProgressPhoto,
  WorkoutLog,
} from "./types"

/** ---------------------------------------------------------------
 *  種目マスタ（EN:FIT 指定リスト）
 *  会員は記録のたびにここから種目を選ぶ。
 *  ------------------------------------------------------------- */
export const EXERCISES: Exercise[] = [
  { id: "bench-press", name: "ベンチプレス", category: "胸", input: "weightReps", enfitPick: true },
  { id: "db-press", name: "ダンベルプレス", category: "胸", input: "weightReps" },
  { id: "chest-press", name: "チェストプレス", category: "胸", input: "weightReps", enfitPick: true },
  { id: "push-up", name: "プッシュアップ", category: "胸", input: "bodyweightReps" },

  { id: "lat-pulldown", name: "ラットプルダウン", category: "背中", input: "weightReps", enfitPick: true },
  { id: "seated-row", name: "シーテッドロウ", category: "背中", input: "weightReps", enfitPick: true },
  { id: "db-row", name: "ワンハンドロウ", category: "背中", input: "weightReps" },
  { id: "deadlift", name: "デッドリフト", category: "背中", input: "weightReps" },

  { id: "squat", name: "スクワット", category: "脚", input: "weightReps", enfitPick: true },
  { id: "leg-press", name: "レッグプレス", category: "脚", input: "weightReps", enfitPick: true },
  { id: "bulgarian", name: "ブルガリアンスクワット", category: "脚", input: "weightReps" },
  { id: "leg-curl", name: "レッグカール", category: "脚", input: "weightReps" },
  { id: "hip-thrust", name: "ヒップスラスト", category: "脚", input: "weightReps", enfitPick: true },

  { id: "shoulder-press", name: "ショルダープレス", category: "肩", input: "weightReps", enfitPick: true },
  { id: "side-raise", name: "サイドレイズ", category: "肩", input: "weightReps" },
  { id: "rear-raise", name: "リアレイズ", category: "肩", input: "weightReps" },

  { id: "arm-curl", name: "アームカール", category: "腕", input: "weightReps" },
  { id: "triceps-pushdown", name: "トライセプスプッシュダウン", category: "腕", input: "weightReps" },

  { id: "plank", name: "プランク", category: "体幹", input: "duration", enfitPick: true },
  { id: "dead-bug", name: "デッドバグ", category: "体幹", input: "bodyweightReps", enfitPick: true },
  { id: "ab-roller", name: "アブローラー", category: "体幹", input: "bodyweightReps" },

  { id: "treadmill", name: "トレッドミル", category: "有酸素", input: "duration" },
  { id: "bike", name: "エアロバイク", category: "有酸素", input: "duration" },
  { id: "running", name: "ランニング（外）", category: "有酸素", input: "duration" },
  { id: "walking", name: "ウォーキング", category: "有酸素", input: "duration" },
]

export const exerciseById = (id: string) => EXERCISES.find((e) => e.id === id)

/** --------------------------------------------------------------- */
export const MEMBER: Member = {
  name: "山田 彩花",
  program: "90日ボディメイクプログラム",
  startDate: "2026-05-12",
  programDays: 90,
  elapsedDays: 76,
  monthlyCount: 8,
  monthlyGoal: 16,
  streakWeeks: 5,
  nextSessionAt: "8/28（金）19:00",
  trainer: "社本",
}

export const PHOTOS: ProgressPhoto[] = [
  {
    angle: "front",
    beforeSrc: "/photos/front-before.svg",
    beforeDate: "2026-05-12",
    latestSrc: "/photos/front-latest.svg",
    latestDate: "2026-08-24",
  },
  {
    angle: "side",
    beforeSrc: "/photos/side-before.svg",
    beforeDate: "2026-05-12",
    latestSrc: "/photos/side-latest.svg",
    latestDate: "2026-08-24",
  },
  {
    angle: "back",
    beforeSrc: "/photos/back-before.svg",
    beforeDate: "2026-05-12",
    latestSrc: "/photos/back-latest.svg",
    latestDate: "2026-08-24",
  },
]

/** --------------------------------------------------------------- */
export const LOGS: WorkoutLog[] = [
  {
    id: "l-12",
    date: "2026-08-25",
    source: "session",
    title: "下半身デー",
    trainer: "社本",
    exercises: [
      { exerciseId: "squat", sets: [{ weight: 40, reps: 10 }, { weight: 45, reps: 8 }, { weight: 45, reps: 8 }] },
      { exerciseId: "hip-thrust", sets: [{ weight: 60, reps: 12 }, { weight: 60, reps: 12 }] },
      { exerciseId: "leg-curl", sets: [{ weight: 25, reps: 12 }, { weight: 25, reps: 10 }] },
    ],
    trainerComment: "スクワットの深さが先月より安定。次回45kgを3セット揃えましょう。",
  },
  {
    id: "l-11",
    date: "2026-08-23",
    source: "self",
    title: "自主トレ",
    exercises: [
      { exerciseId: "running", sets: [{ minutes: 32 }] },
      { exerciseId: "plank", sets: [{ minutes: 1 }, { minutes: 1 }] },
    ],
    memo: "朝ラン。気持ちよかった。",
  },
  {
    id: "l-10",
    date: "2026-08-21",
    source: "session",
    title: "上半身デー",
    trainer: "社本",
    exercises: [
      { exerciseId: "chest-press", sets: [{ weight: 25, reps: 12 }, { weight: 30, reps: 10 }, { weight: 30, reps: 9 }] },
      { exerciseId: "lat-pulldown", sets: [{ weight: 30, reps: 12 }, { weight: 32.5, reps: 10 }] },
      { exerciseId: "shoulder-press", sets: [{ weight: 12, reps: 12 }, { weight: 12, reps: 10 }] },
    ],
    trainerComment: "肩がすくむクセが減りました。フォーム安定。",
  },
  {
    id: "l-09",
    date: "2026-08-19",
    source: "self",
    title: "自主トレ",
    exercises: [
      { exerciseId: "walking", sets: [{ minutes: 45 }] },
    ],
    memo: "仕事帰りに一駅歩いた",
  },
  {
    id: "l-08",
    date: "2026-08-18",
    source: "session",
    title: "全身サーキット",
    trainer: "社本",
    exercises: [
      { exerciseId: "leg-press", sets: [{ weight: 70, reps: 12 }, { weight: 80, reps: 10 }] },
      { exerciseId: "seated-row", sets: [{ weight: 30, reps: 12 }, { weight: 30, reps: 12 }] },
      { exerciseId: "dead-bug", sets: [{ reps: 20 }, { reps: 20 }] },
    ],
  },
  {
    id: "l-07",
    date: "2026-08-15",
    source: "self",
    title: "自主トレ",
    exercises: [
      { exerciseId: "push-up", sets: [{ reps: 15 }, { reps: 12 }, { reps: 10 }] },
      { exerciseId: "plank", sets: [{ minutes: 1 }, { minutes: 1 }, { minutes: 1 }] },
    ],
    memo: "自宅で。プランク3セットできた",
  },
  {
    id: "l-06",
    date: "2026-08-14",
    source: "session",
    title: "下半身デー",
    trainer: "社本",
    exercises: [
      { exerciseId: "squat", sets: [{ weight: 40, reps: 10 }, { weight: 40, reps: 10 }, { weight: 40, reps: 8 }] },
      { exerciseId: "bulgarian", sets: [{ weight: 8, reps: 10 }, { weight: 8, reps: 10 }] },
    ],
    trainerComment: "40kgが3セット揃いました。順調です。",
  },
  {
    id: "l-05",
    date: "2026-08-11",
    source: "session",
    title: "上半身デー",
    trainer: "社本",
    exercises: [
      { exerciseId: "chest-press", sets: [{ weight: 25, reps: 12 }, { weight: 25, reps: 12 }] },
      { exerciseId: "lat-pulldown", sets: [{ weight: 30, reps: 12 }, { weight: 30, reps: 10 }] },
    ],
  },
  {
    id: "l-04",
    date: "2026-08-09",
    source: "self",
    title: "自主トレ",
    exercises: [{ exerciseId: "bike", sets: [{ minutes: 25 }] }],
  },
  {
    id: "l-03",
    date: "2026-08-07",
    source: "session",
    title: "全身サーキット",
    trainer: "社本",
    exercises: [
      { exerciseId: "leg-press", sets: [{ weight: 70, reps: 12 }, { weight: 70, reps: 12 }] },
      { exerciseId: "db-row", sets: [{ weight: 10, reps: 12 }, { weight: 10, reps: 12 }] },
    ],
  },
  {
    id: "l-02",
    date: "2026-08-04",
    source: "session",
    title: "下半身デー",
    trainer: "社本",
    exercises: [
      { exerciseId: "squat", sets: [{ weight: 35, reps: 12 }, { weight: 35, reps: 10 }] },
      { exerciseId: "hip-thrust", sets: [{ weight: 50, reps: 12 }, { weight: 55, reps: 10 }] },
    ],
  },
  {
    id: "l-01",
    date: "2026-08-02",
    source: "self",
    title: "自主トレ",
    exercises: [{ exerciseId: "running", sets: [{ minutes: 28 }] }],
    memo: "久しぶりのラン",
  },
]
