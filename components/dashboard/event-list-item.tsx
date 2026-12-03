"use client"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RiCheckboxCircleFill, RiTimeLine } from "@remixicon/react"

interface EventListItemProps {
  event: ScheduleEvent
  onSelect: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
  compact?: boolean
}

export function EventListItem({
  event,
  onSelect,
  onToggleComplete,
  compact,
}: EventListItemProps) {
  return (
    <div
      className={cn(
        "flex w-full gap-2 rounded-lg border bg-card text-left sm:gap-3",
        event.completed && "opacity-90",
        compact ? "p-2" : "p-3"
      )}
    >
      <div className="flex shrink-0 items-start pt-0.5">
        <Checkbox
          checked={event.completed}
          onCheckedChange={(checked) => onToggleComplete?.(event, checked)}
          aria-label={event.completed ? "완료 해제" : "완료로 표시"}
        />
      </div>

      <button
        type="button"
        onClick={() => onSelect(event)}
        className="flex min-w-0 flex-1 gap-3 text-left transition-colors hover:opacity-90"
      >
        <div className="flex min-w-[3.5rem] flex-col items-end gap-1 sm:min-w-[4.5rem]">
          <span
            className={cn(
              "font-mono text-sm tabular-nums",
              event.isAllDay ? "font-medium" : "text-muted-foreground"
            )}
          >
            {event.time}
          </span>
          {event.completed ? (
            <RiCheckboxCircleFill className="size-4 text-muted-foreground" aria-hidden />
          ) : (
            <RiTimeLine className="size-4 text-primary" aria-hidden />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <p className={cn("font-medium leading-snug", compact && "text-sm")}>{event.title}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {event.department}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {event.completed ? "완료" : "진행중"}
            </span>
          </div>
          {!compact && event.notes ? (
            <p className="line-clamp-2 text-xs text-muted-foreground">{event.notes}</p>
          ) : null}
        </div>
      </button>
    </div>
  )
}