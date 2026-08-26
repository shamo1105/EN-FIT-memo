"use client"

import * as React from "react"
import { NotebookPen, Plus } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { BeforeAfter } from "@/components/enfit/before-after"
import { MonthSummary } from "@/components/enfit/month-summary"
import { RecordForm } from "@/components/enfit/record-form"
import { Timeline } from "@/components/enfit/timeline"
import { LOGS, MEMBER, PHOTOS } from "@/data/mock"
import type { WorkoutLog } from "@/data/types"

function Header({ name }: { name: string }) {
  return (
    <header className="bg-background/85 sticky top-0 z-30 border-b backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1400px] items-center gap-3 px-4 py-3">
        <div className="bg-brand text-brand-foreground flex size-8 items-center justify-center rounded-lg">
          <NotebookPen className="size-4" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-tight tracking-tight">
            EN:FIT <span className="text-brand">MEMO</span>
          </p>
          <p className="text-muted-foreground text-xs leading-tight">
            {name} さん
          </p>
        </div>
        <Avatar className="ml-auto size-8">
          <AvatarFallback className="text-xs">
            {name.slice(0, 1)}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

export default function Page() {
  const [logs, setLogs] = React.useState<WorkoutLog[]>(LOGS)
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const member = React.useMemo(() => {
    const thisMonth = new Date().toISOString().slice(0, 7)
    const count = logs.filter((l) => l.date.startsWith(thisMonth)).length
    return { ...MEMBER, monthlyCount: Math.max(MEMBER.monthlyCount, count) }
  }, [logs])

  const addLog = (log: WorkoutLog) =>
    setLogs((prev) => [log, ...prev].sort((a, b) => (a.date < b.date ? 1 : -1)))

  return (
    <div className="flex flex-1 flex-col lg:h-svh lg:overflow-hidden">
      <Header name={member.name} />

      <main
        className="mx-auto grid w-full max-w-[1400px] flex-1 gap-4 p-4 pb-24
                   lg:min-h-0 lg:grid-cols-[minmax(300px,340px)_minmax(0,1fr)_minmax(320px,380px)]
                   lg:overflow-hidden lg:pb-4"
      >
        {/* ①＋② 大きい地図 */}
        <div className="flex flex-col gap-4 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
          <MonthSummary member={member} />
          <BeforeAfter photos={PHOTOS} />
        </div>

        {/* ③ 小さい地図 */}
        <div className="flex flex-col lg:min-h-0">
          <Timeline logs={logs} />
        </div>

        {/* ④ 記録する（PCは常時表示、スマホは下のボタンからシート） */}
        <div className="hidden lg:flex lg:min-h-0 lg:flex-col">
          <Card className="lg:min-h-0 lg:flex-1 lg:overflow-hidden">
            <CardContent className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
              <div>
                <p className="font-semibold">今日の記録をつける</p>
                <p className="text-muted-foreground text-xs">
                  種目を選んで、重量と回数を入力
                </p>
              </div>
              <RecordForm logs={logs} onSave={addLog} />
            </CardContent>
          </Card>
        </div>
      </main>

      {/* スマホ: 親指の届く位置に常設 */}
      <div className="bg-background/85 fixed inset-x-0 bottom-0 z-30 border-t p-3 backdrop-blur-sm lg:hidden">
        <Dialog open={sheetOpen} onOpenChange={setSheetOpen}>
          <DialogTrigger asChild>
            <Button variant="brand" size="xl" className="w-full">
              <Plus />
              自主トレを記録する
            </Button>
          </DialogTrigger>
          <DialogContent variant="sheet" className="gap-0">
            <div className="border-b p-5 pr-12">
              <DialogTitle className="text-base">今日の記録をつける</DialogTitle>
              <DialogDescription>
                種目を選んで、重量と回数を入力
              </DialogDescription>
            </div>
            <div className="max-h-[72svh] overflow-y-auto p-5">
              <RecordForm
                logs={logs}
                onSave={addLog}
                onDone={() => setSheetOpen(false)}
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
