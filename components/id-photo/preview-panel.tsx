"use client"

import { ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface PreviewPanelProps {
  generatedImage: string | null
  isGenerating: boolean
  progress?: number
  /** 与所选证件照毫米比例一致，保证横版/竖版预览框与输出规格一致 */
  aspectWidthMm: number
  aspectHeightMm: number
}

export function PreviewPanel({
  generatedImage,
  isGenerating,
  progress = 0,
  aspectWidthMm,
  aspectHeightMm,
}: PreviewPanelProps) {
  const arW = Math.max(1, aspectWidthMm)
  const arH = Math.max(1, aspectHeightMm)

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-foreground">处理结果</h3>
      <div className="flex w-full justify-center">
        <div
          className={cn(
            "relative flex w-full max-w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-muted",
            "max-h-[min(70vh,42rem)]"
          )}
          style={{ aspectRatio: `${arW} / ${arH}` }}
        >
        {isGenerating ? (
          <div className="flex flex-col items-center gap-3">
            <div className="relative h-10 w-10">
              <svg className="h-10 w-10 animate-spin" viewBox="0 0 40 40">
                <circle
                  className="stroke-muted-foreground/20"
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  strokeWidth="3"
                />
                <circle
                  className="stroke-primary"
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={100}
                  strokeDashoffset={100 - progress}
                  transform="rotate(-90 20 20)"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
                {Math.round(progress)}%
              </span>
            </div>
            <span className="max-w-[14rem] text-center text-xs text-muted-foreground">
              处理中，请勿切换网页
            </span>
          </div>
        ) : generatedImage ? (
          <img
            src={generatedImage}
            alt="处理结果"
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <ImageIcon className="h-8 w-8" />
            <span className="text-xs">等待处理</span>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}
