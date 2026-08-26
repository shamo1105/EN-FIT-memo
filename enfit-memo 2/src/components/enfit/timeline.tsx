"use client"

import * as React from "react"
import { Dumbbell, MessageSquareQuote, User } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { LogSource, WorkoutLog } from "@/data/types"
import { exerciseById } from "@/data/mock"
import {
  formatDate,
  formatSet,
  formatWeekday,
  summarizeExercise,
  totalVolume,
} from "./format"

type Filter = "all" | LogSource

/** 出どころのバッジ。色の規則: オレンジ = EN:FIT 由来 / グレー = 自分でやった分 */
function SourceBadge({ source }: { source: LogSource }) {
  return source === "session" ? (
    <Badge variant="brand" className="gap-1">
      <Dumbbell />
      EN:FIT
    </Badge>
  ) : (
    <Badge variant="secondary" className="gap-1">
      <User />
      自主トレ
    </Badge>
  )
}

function LogDetail({ log }: { log: WorkoutLog }) {
  const volume = totalVolume(log)
  return (
    <div className="flex flex-col gap-4 overflow-y-auto">
      <div className="flex flex-col gap-3">
        {log.exercises.map((ex) => {
          const master = exerciseById(ex.exerciseId)
          return (
            <div key={ex.exerciseId} className="rounded-lg border p-3">
              <div className="flex items-center gap-2">
                <span className="font-medium">{master?.name ?? ex.exerciseId}</span>
                {master?.category && (
                  <Badge variant="outline">{master.category}</Badge>
                )}
              </div>
              <ul className="mt-2 flex flex-col gap-1">
                {ex.sets.map((set, i) => (
                  <li
                    key={i}
                    className="tabular flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {i + 1}セット目
                    </span>
                    <span className="font-medium">{formatSet(set)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      {volume > 0 && (
        <p className="text-muted-foreground tabular text-sm">
          総ボリューム{" "}
          <span className="text-foreground font-semibold">
            {volume.toLocaleString()}
          </span>{" "}
          kg
        </p>
      )}

      {log.memo && (
        <div className="bg-muted/60 rounded-lg p-3 text-sm">
          <p className="text-muted-foreground mb-1 text-xs">自分のメモ</p>
          {log.memo}
        </div>
      )}

      {log.trainerComment && (
        <div className="bg-brand-soft text-foreground rounded-lg p-3 text-sm">
          <p className="text-brand mb-1 flex items-center gap-1 text-xs font-medium">
            <MessageSquareQuote className="size-3.5" />
            {log.trainer} トレーナーより
          </p>
          {log.trainerComment}
        </div>
      )}
    </div>
  )
}

function TimelineRow({
  log,
  onOpen,
}: {
  log: WorkoutLog
  onOpen: (log: WorkoutLog) => void
}) {
  const items = log.exercises.map(summarizeExercise)
  const shown = items.slice(0, 3)
  const rest = items.length - shown.length

  return (
    <button
      type="button"
      onClick={() => onOpen(log)}
      className="hover:bg-accent/50 focus-visible:ring-ring/50 flex w-full gap-3 rounded-lg p-3 text-left transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
    >
      {/* 日付 */}
      <div className="tabular w-10 shrink-0 pt-0.5 text-center">
        <div className="text-sm font-semibold leading-tight">
          {formatDate(log.date)}
        </div>
        <div className="text-muted-foreground text-[11px]">
          {formatWeekday(log.date)}
        </div>
      </div>

      {/* 中身 */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <SourceBadge source={log.source} />
          {/* バッジと同じ言葉は繰り返さない */}
          {log.title !== "自主トレ" && (
            <span className="truncate text-sm font-medium">{log.title}</span>
          )}
          {log.trainer && (
            <span className="text-muted-foreground text-xs">
              担当 {log.trainer}
            </span>
          )}
        </div>

        <ul className="mt-1.5 flex flex-col gap-0.5">
          {shown.map((it) => (
            <li
              key={it.name}
              className="tabular text-muted-foreground flex items-baseline gap-2 text-sm"
            >
              <span className="text-foreground truncate">{it.name}</span>
              <span className="ml-auto shrink-0 whitespace-nowrap">
                {it.top}
                {it.setCount > 1 && (
                  <span className="text-muted-foreground/70">
                    {" "}
                    / {it.setCount}セット
                  </span>
                )}
              </span>
            </li>
          ))}
          {rest > 0 && (
            <li className="text-muted-foreground text-xs">ほか {rest} 種目</li>
          )}
        </ul>

        {log.trainerComment && (
          <p className="text-brand mt-1.5 line-clamp-2 text-xs">
            <MessageSquareQuote className="mr-1 inline size-3 shrink-0 align-[-0.15em]" />
            {log.trainerComment}
          </p>
        )}
      </div>
    </button>
  )
}

/** ③ 小さい地図 — トレーナー記録と自主トレを1本の線に混ぜる */
export function Timeline({ logs }: { logs: WorkoutLog[] }) {
  const [filter, setFilter] = React.useState<Filter>("all")
  const [open, setOpen] = React.useState<WorkoutLog | null>(null)

  const filtered = React.useMemo(
    () => (filter === "all" ? logs : logs.filter((l) => l.source === filter)),
    [logs, filter]
  )

  return (
    <Card className="lg:h-full lg:min-h-0">
      <CardContent className="flex flex-col gap-3 lg:min-h-0 lg:flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-semibold">記録</p>
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <TabsList>
              <TabsTrigger value="all">すべて</TabsTrigger>
              <TabsTrigger value="session">EN:FIT</TabsTrigger>
              <TabsTrigger value="self">自主トレ</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="-mx-3 flex flex-col divide-y lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
          {filtered.map((log) => (
            <TimelineRow key={log.id} log={log} onOpen={setOpen} />
          ))}
          {filtered.length === 0 && (
            <p className="text-muted-foreground px-3 py-10 text-center text-sm">
              まだ記録がありません
            </p>
          )}
        </div>
      </CardContent>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent variant="sheet" className="gap-0">
          {open && (
            <>
              <div className="flex flex-col gap-1 border-b p-5 pr-12">
                <div className="flex items-center gap-2">
                  <SourceBadge source={open.source} />
                  <DialogTitle className="text-base">{open.title}</DialogTitle>
                </div>
                <DialogDescription className="tabular">
                  {open.date.replaceAll("-", "/")}（{formatWeekday(open.date)}）
                  {open.trainer && ` ・ 担当 ${open.trainer}`}
                </DialogDescription>
              </div>
              <div className="max-h-[65svh] overflow-y-auto p-5">
                <LogDetail log={open} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  )
}
