"use client"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { formatEventDateHeader } from "@/lib/schedule/format"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { RiCheckboxCircleFill, RiExternalLinkLine, RiTimeLine } from "@remixicon/react"

interface EventDetailSheetProps {
  event: ScheduleEvent | null
  open: boolean
  onOpenChange: (open: boolean) => void
  sheetUrl: string
  onToggleComplete?: ToggleCompletedHandler
}

export function EventDetailSheet({
  event,
  open,
  onOpenChange,
  sheetUrl,
  onToggleComplete,
}: EventDetailSheetProps) {
  if (!event) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-heading text-left">{event.title}</SheetTitle>
          <SheetDescription className="text-left">
            {formatEventDateHeader(event.date)} · {event.time}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-4 px-4 pb-6">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border bg-muted/30 p-3">
            <Checkbox
              checked={event.completed}
              onCheckedChange={(checked) => onToggleComplete?.(event, checked)}
            />
            <span className="text-sm font-medium">완료로 표시</span>
          </label>
          <p className="text-xs text-muted-foreground">
            체크한 완료 상태는 이 브라우저에만 저장됩니다. Google 스프레드시트에는 자동 반영되지
            않습니다.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{event.department}</Badge>
            <Badge variant={event.completed ? "outline" : "default"} className="gap-1">
              {event.completed ? (
                <>
                  <RiCheckboxCircleFill className="size-3.5" aria-hidden />
                  완료
                </>
              ) : (
                <>
                  <RiTimeLine className="size-3.5" aria-hidden />
                  진행중
                </>
              )}
            </Badge>
            {event.isAllDay ? <Badge variant="outline">종일</Badge> : null}
          </div>

          {event.notes ? (
            <div className="rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
              <p className="mb-1 text-xs font-medium text-muted-foreground">비고</p>
              <p className="whitespace-pre-wrap">{event.notes}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">비고 없음</p>
          )}

          <a
            href={sheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), "inline-flex w-fit gap-2")}
          >
            <RiExternalLinkLine className="size-4" aria-hidden />
            스프레드시트에서 보기
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}