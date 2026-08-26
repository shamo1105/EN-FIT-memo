"use client"

import * as React from "react"
import { Check, Minus, Plus, Search, Sparkles, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EXERCISES, exerciseById } from "@/data/mock"
import {
  EXERCISE_CATEGORIES,
  type Exercise,
  type ExerciseCategory,
  type ExerciseLog,
  type SetLog,
  type WorkoutLog,
} from "@/data/types"
import { formatSet, topSet } from "./format"

/** 種目ごとの「前回の代表セット」。入力はさせるが、目安は見せる。 */
export function lastSetByExercise(logs: WorkoutLog[]) {
  const map = new Map<string, { set: SetLog; date: string }>()
  for (const log of [...logs].sort((a, b) => (a.date < b.date ? 1 : -1))) {
    for (const ex of log.exercises) {
      if (map.has(ex.exerciseId)) continue
      const t = topSet(ex.sets)
      if (t) map.set(ex.exerciseId, { set: t, date: log.date })
    }
  }
  return map
}

function NumberField({
  label,
  unit,
  value,
  step,
  hint,
  onChange,
}: {
  label: string
  unit: string
  value: string
  step: number
  hint?: string
  onChange: (v: string) => void
}) {
  const bump = (dir: 1 | -1) => {
    const n = Number(value || 0) + dir * step
    onChange(String(Math.max(0, Math.round(n * 10) / 10)))
  }
  return (
    <div className="flex items-center gap-2">
      <Label className="text-muted-foreground w-8 shrink-0 text-xs">
        {label}
      </Label>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="size-10 shrink-0"
        aria-label={`${label}を減らす`}
        onClick={() => bump(-1)}
      >
        <Minus />
      </Button>
      <div className="relative min-w-0 flex-1">
        <Input
          inputMode="decimal"
          value={value}
          placeholder={hint}
          onChange={(e) => onChange(e.target.value.replace(/[^\d.]/g, ""))}
          className="tabular pr-9 text-center text-base font-semibold"
        />
        <span className="text-muted-foreground pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs">
          {unit}
        </span>
      </div>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="size-10 shrink-0"
        aria-label={`${label}を増やす`}
        onClick={() => bump(1)}
      >
        <Plus />
      </Button>
    </div>
  )
}

type DraftSet = { weight: string; reps: string; minutes: string }
type Draft = { exerciseId: string; sets: DraftSet[] }

const emptySet = (): DraftSet => ({ weight: "", reps: "", minutes: "" })

/** ④ 記録する — 種目を選んで入力する */
export function RecordForm({
  logs,
  onSave,
  onDone,
}: {
  logs: WorkoutLog[]
  onSave: (log: WorkoutLog) => void
  onDone?: () => void
}) {
  const [category, setCategory] = React.useState<ExerciseCategory>("胸")
  const [query, setQuery] = React.useState("")
  const [drafts, setDrafts] = React.useState<Draft[]>([])
  const [memo, setMemo] = React.useState("")

  const lastMap = React.useMemo(() => lastSetByExercise(logs), [logs])

  const visible: Exercise[] = React.useMemo(() => {
    if (query.trim()) {
      const q = query.trim()
      return EXERCISES.filter((e) => e.name.includes(q))
    }
    return EXERCISES.filter((e) => e.category === category)
  }, [category, query])

  const addExercise = (id: string) => {
    setDrafts((d) =>
      d.some((x) => x.exerciseId === id)
        ? d
        : [...d, { exerciseId: id, sets: [emptySet()] }]
    )
  }

  const patchSet = (exId: string, i: number, patch: Partial<DraftSet>) =>
    setDrafts((d) =>
      d.map((x) =>
        x.exerciseId === exId
          ? {
              ...x,
              sets: x.sets.map((s, si) => (si === i ? { ...s, ...patch } : s)),
            }
          : x
      )
    )

  const canSave = drafts.some((d) =>
    d.sets.some((s) => s.weight || s.reps || s.minutes)
  )

  const save = () => {
    const exercises: ExerciseLog[] = drafts
      .map((d) => {
        const master = exerciseById(d.exerciseId)
        const sets: SetLog[] = d.sets
          .map((s): SetLog | null => {
            if (master?.input === "duration")
              return s.minutes ? { minutes: Number(s.minutes) } : null
            if (master?.input === "bodyweightReps")
              return s.reps ? { reps: Number(s.reps) } : null
            return s.weight && s.reps
              ? { weight: Number(s.weight), reps: Number(s.reps) }
              : null
          })
          .filter((s): s is SetLog => s !== null)
        return { exerciseId: d.exerciseId, sets }
      })
      .filter((e) => e.sets.length > 0)

    if (exercises.length === 0) return

    const today = new Date()
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

    onSave({
      id: `local-${Date.now()}`,
      date: iso,
      source: "self",
      title: "自主トレ",
      exercises,
      memo: memo.trim() || undefined,
    })
    setDrafts([])
    setMemo("")
    onDone?.()
  }

  return (
    <div className="flex min-h-0 flex-col gap-4">
      {/* 種目を選ぶ */}
      <div className="flex flex-col gap-2">
        <div className="relative">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="種目を検索"
            className="pl-9"
          />
        </div>

        {!query.trim() && (
          <div className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
            {EXERCISE_CATEGORIES.map((c) => (
              <Button
                key={c}
                type="button"
                size="sm"
                variant={c === category ? "default" : "outline"}
                className="shrink-0"
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-1.5">
          {visible.map((ex) => {
            const picked = drafts.some((d) => d.exerciseId === ex.id)
            return (
              <Button
                key={ex.id}
                type="button"
                variant={picked ? "brand" : "outline"}
                className="h-auto justify-start gap-1.5 px-3 py-2.5 text-left text-sm whitespace-normal"
                onClick={() => addExercise(ex.id)}
              >
                {picked ? (
                  <Check className="shrink-0" />
                ) : ex.enfitPick ? (
                  <Sparkles className="text-brand shrink-0" />
                ) : null}
                <span className="min-w-0 flex-1">{ex.name}</span>
              </Button>
            )
          })}
          {visible.length === 0 && (
            <p className="text-muted-foreground col-span-2 py-6 text-center text-sm">
              該当する種目がありません
            </p>
          )}
        </div>

        <p className="text-muted-foreground flex items-center gap-1 text-xs">
          <Sparkles className="text-brand size-3" />
          はEN:FITのプログラム推奨種目
        </p>
      </div>

      {/* 入力 */}
      {drafts.length > 0 && (
        <div className="flex flex-col gap-3 border-t pt-4">
          {drafts.map((d) => {
            const master = exerciseById(d.exerciseId)
            const last = lastMap.get(d.exerciseId)
            return (
              <div key={d.exerciseId} className="rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{master?.name}</span>
                  {last && (
                    <Badge variant="outline" className="tabular">
                      前回 {formatSet(last.set)}
                    </Badge>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="ml-auto size-8"
                    aria-label={`${master?.name}を外す`}
                    onClick={() =>
                      setDrafts((v) =>
                        v.filter((x) => x.exerciseId !== d.exerciseId)
                      )
                    }
                  >
                    <X />
                  </Button>
                </div>

                <div className="mt-3 flex flex-col gap-3">
                  {d.sets.map((s, i) => (
                    <div
                      key={i}
                      className="border-muted flex flex-col gap-2 border-l-2 pl-2.5"
                    >
                      <span className="text-muted-foreground tabular text-xs">
                        セット {i + 1}
                      </span>
                      {master?.input === "duration" ? (
                        <NumberField
                          label="時間"
                          unit="分"
                          step={5}
                          value={s.minutes}
                          hint={last?.set.minutes ? String(last.set.minutes) : undefined}
                          onChange={(v) =>
                            patchSet(d.exerciseId, i, { minutes: v })
                          }
                        />
                      ) : (
                        <>
                          {master?.input === "weightReps" && (
                            <NumberField
                              label="重量"
                              unit="kg"
                              step={2.5}
                              value={s.weight}
                              hint={
                                last?.set.weight
                                  ? String(last.set.weight)
                                  : undefined
                              }
                              onChange={(v) =>
                                patchSet(d.exerciseId, i, { weight: v })
                              }
                            />
                          )}
                          <NumberField
                            label="回数"
                            unit="回"
                            step={1}
                            value={s.reps}
                            hint={last?.set.reps ? String(last.set.reps) : undefined}
                            onChange={(v) =>
                              patchSet(d.exerciseId, i, { reps: v })
                            }
                          />
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="mt-2 w-full"
                  onClick={() =>
                    setDrafts((v) =>
                      v.map((x) =>
                        x.exerciseId === d.exerciseId
                          ? {
                              ...x,
                              sets: [
                                ...x.sets,
                                { ...x.sets[x.sets.length - 1] },
                              ],
                            }
                          : x
                      )
                    )
                  }
                >
                  <Plus />
                  セットを追加
                </Button>
              </div>
            )
          })}

          <div>
            <Label htmlFor="memo" className="text-muted-foreground mb-1 text-xs">
              メモ（任意）
            </Label>
            <Input
              id="memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="調子・体感など"
            />
          </div>
        </div>
      )}

      {/* 入力中もいつでも押せるよう下に貼り付ける */}
      <div className="bg-background sticky bottom-0 -mx-1 px-1 pt-2 pb-1">
        <Button
          type="button"
          variant="brand"
          size="xl"
          className="w-full"
          disabled={!canSave}
          onClick={save}
        >
          {canSave
            ? "この内容で記録する"
            : drafts.length === 0
              ? "種目を選んでください"
              : "重量と回数を入力してください"}
        </Button>
      </div>
    </div>
  )
}
