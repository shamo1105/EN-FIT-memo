"use client"

/* eslint-disable @next/next/no-img-element */
import * as React from "react"
import { Columns2, Expand, MoveHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { PhotoAngle, ProgressPhoto } from "@/data/types"

const ANGLE_LABEL: Record<PhotoAngle, string> = {
  front: "正面",
  side: "横",
  back: "背面",
}

/** ドラッグで前後を見比べるスライダー。写真が主役なので余計な装飾は載せない。 */
function CompareSlider({
  photo,
  className,
}: {
  photo: ProgressPhoto
  className?: string
}) {
  const [pct, setPct] = React.useState(50)
  const ref = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)

  const setFromClientX = React.useCallback((clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPct(Math.max(0, Math.min(100, next)))
  }, [])

  React.useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current) return
      e.preventDefault()
      setFromClientX(e.clientX)
    }
    const up = () => {
      dragging.current = false
    }
    window.addEventListener("pointermove", move, { passive: false })
    window.addEventListener("pointerup", up)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
    }
  }, [setFromClientX])

  return (
    <div
      ref={ref}
      className={`bg-muted relative aspect-[3/4] w-full touch-none overflow-hidden rounded-lg select-none ${className ?? ""}`}
      onPointerDown={(e) => {
        dragging.current = true
        setFromClientX(e.clientX)
      }}
    >
      {/* 最新（下地） */}
      <img
        src={photo.latestSrc}
        alt={`${ANGLE_LABEL[photo.angle]} 最新`}
        className="absolute inset-0 size-full object-cover"
        draggable={false}
      />
      {/* 初回（左側だけ見せる。clip-path なので画像は歪まない） */}
      <img
        src={photo.beforeSrc}
        alt={`${ANGLE_LABEL[photo.angle]} 初回`}
        className="absolute inset-0 size-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        draggable={false}
      />

      <Badge className="absolute top-2 left-2 bg-black/55 text-white">初回</Badge>
      <Badge variant="brand" className="absolute top-2 right-2">
        最新
      </Badge>

      {/* ハンドル */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90"
        style={{ left: `${pct}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md">
          <MoveHorizontal className="size-4 text-neutral-800" />
        </div>
      </div>

      {/* キーボード操作用 */}
      <input
        type="range"
        min={0}
        max={100}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        aria-label="初回と最新の比較位置"
        className="absolute inset-x-0 bottom-0 h-8 w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}

function SideBySide({ photo }: { photo: ProgressPhoto }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {(
        [
          { src: photo.beforeSrc, date: photo.beforeDate, label: "初回", brand: false },
          { src: photo.latestSrc, date: photo.latestDate, label: "最新", brand: true },
        ] as const
      ).map((p) => (
        <div key={p.label} className="flex flex-col gap-1.5">
          <div className="bg-muted relative aspect-[3/4] overflow-hidden rounded-lg">
            <img
              src={p.src}
              alt={`${ANGLE_LABEL[photo.angle]} ${p.label}`}
              className="size-full object-cover"
              draggable={false}
            />
            <Badge
              variant={p.brand ? "brand" : "default"}
              className={p.brand ? "absolute top-2 left-2" : "absolute top-2 left-2 bg-black/55 text-white"}
            >
              {p.label}
            </Badge>
          </div>
          <p className="text-muted-foreground tabular text-center text-xs">
            {p.date.replaceAll("-", "/")}
          </p>
        </div>
      ))}
    </div>
  )
}

/** ② 主役 — 写真の前後比較 */
export function BeforeAfter({ photos }: { photos: ProgressPhoto[] }) {
  const [angle, setAngle] = React.useState<PhotoAngle>("front")
  const [mode, setMode] = React.useState<"compare" | "side">("compare")
  const photo = photos.find((p) => p.angle === angle) ?? photos[0]

  const weeks = Math.round(
    (new Date(photo.latestDate).getTime() - new Date(photo.beforeDate).getTime()) /
      (1000 * 60 * 60 * 24 * 7)
  )

  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-semibold">ビフォーアフター</p>
            <p className="text-muted-foreground tabular text-xs">
              この {weeks} 週間の変化
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label={mode === "compare" ? "並べて表示" : "重ねて比較"}
              onClick={() => setMode(mode === "compare" ? "side" : "compare")}
            >
              {mode === "compare" ? <Columns2 /> : <MoveHorizontal />}
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="大きく見る">
                  <Expand />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogTitle className="text-base">
                  ビフォーアフター・{ANGLE_LABEL[photo.angle]}
                </DialogTitle>
                <CompareSlider photo={photo} className="max-h-[70svh]" />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs value={angle} onValueChange={(v) => setAngle(v as PhotoAngle)}>
          <TabsList className="w-full">
            {photos.map((p) => (
              <TabsTrigger key={p.angle} value={p.angle}>
                {ANGLE_LABEL[p.angle]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {mode === "compare" ? (
          <>
            <CompareSlider photo={photo} />
            <div className="tabular text-muted-foreground flex items-center justify-between text-xs">
              <span>初回 {photo.beforeDate.replaceAll("-", "/")}</span>
              <span>最新 {photo.latestDate.replaceAll("-", "/")}</span>
            </div>
          </>
        ) : (
          <SideBySide photo={photo} />
        )}
      </CardContent>
    </Card>
  )
}
