"use client"

import { CalendarClock, Flame } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Member } from "@/data/types"

/** ① 大きい地図 — 「今月どれだけ動けているか」だけを一目で。
 *  数字は3つまで。ここに項目を足すとコックピット化する。 */
export function MonthSummary({ member }: { member: Member }) {
  const monthPct = Math.min(
    100,
    Math.round((member.monthlyCount / member.monthlyGoal) * 100)
  )
  const programPct = Math.min(
    100,
    Math.round((member.elapsedDays / member.programDays) * 100)
  )

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-muted-foreground text-xs">今月の稼働</p>
            <p className="tabular mt-0.5 flex items-baseline gap-1.5">
              <span className="text-4xl font-bold leading-none">
                {member.monthlyCount}
              </span>
              <span className="text-muted-foreground text-sm">
                / {member.monthlyGoal} 回
              </span>
            </p>
          </div>
          <Badge variant="brandSoft" className="gap-1 px-2 py-1">
            <Flame />
            {member.streakWeeks}週連続
          </Badge>
        </div>

        <Progress value={monthPct} aria-label={`今月の稼働 ${monthPct}%`} />

        <div className="border-t pt-3">
          <div className="text-muted-foreground flex items-center justify-between text-xs">
            <span>{member.program}</span>
            <span className="tabular">
              残り {member.programDays - member.elapsedDays}日
            </span>
          </div>
          <Progress
            value={programPct}
            className="mt-2 h-1"
            aria-label={`プログラム進捗 ${programPct}%`}
          />
        </div>

        {member.nextSessionAt && (
          <div className="bg-muted/60 flex items-center gap-2 rounded-lg px-3 py-2 text-sm">
            <CalendarClock className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground">次回セッション</span>
            <span className="ml-auto font-medium">{member.nextSessionAt}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
