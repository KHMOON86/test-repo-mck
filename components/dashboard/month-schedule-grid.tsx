"use client"

import * as React from "react"
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns"
import { ko } from "date-fns/locale"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { formatMonthYear } from "@/lib/schedule/format"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react"

const MAX_EVENTS_IN_CELL = 3

const WEEKDAY_LABELS = Array.from({ length: 7 }, (_, i) =>
  format(new Date(2024, 0, 7 + i), "EEE", { locale: ko })
)

interface MonthScheduleGridProps {
  events: ScheduleEvent[]
  month: Date
  onMonthChange: (month: Date) => void
  selectedDateIso: string
  onSelectDate: (dateIso: string) => void
  onSelectEvent: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
  referenceDateIso: string
}

export function MonthScheduleGrid({
  events,
  month,
  onMonthChange,
  selectedDateIso,
  onSelectDate,
  onSelectEvent,
  onToggleComplete,
  referenceDateIso,
}: MonthScheduleGridProps) {
  const eventsByDate = React.useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>()
    for (const event of events) {
      const list = map.get(event.date) ?? []
      list.push(event)
      map.set(event.date, list)
    }
    return map
  }, [events])

  const days = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { locale: ko })
    const end = endOfWeek(endOfMonth(month), { locale: ko })
    return eachDayOfInterval({ start, end })
  }, [month])

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="이전 달"
          onClick={() => onMonthChange(subMonths(month, 1))}
        >
          <RiArrowLeftSLine className="size-4" />
        </Button>
        <h2 className="font-heading text-base font-semibold sm:text-lg">
          {formatMonthYear(month)}
        </h2>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="다음 달"
          onClick={() => onMonthChange(addMonths(month, 1))}
        >
          <RiArrowRightSLine className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border bg-border text-center">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="bg-muted/50 px-1 py-2 text-[0.65rem] font-medium text-muted-foreground sm:text-xs"
          >
            {label}
          </div>
        ))}

        {days.map((day) => {
          const iso = format(day, "yyyy-MM-dd")
          const inMonth = isSameMonth(day, month)
          const dayEvents = eventsByDate.get(iso) ?? []
          const visible = dayEvents.slice(0, MAX_EVENTS_IN_CELL)
          const hiddenCount = dayEvents.length - visible.length
          const isSelected = iso === selectedDateIso
          const isReferenceDay = iso === referenceDateIso

          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelectDate(iso)}
              className={cn(
                "flex min-h-[7.5rem] flex-col bg-card p-1.5 text-left transition-colors hover:bg-muted/30 sm:min-h-[8.5rem] sm:p-2",
                !inMonth && "bg-muted/25 text-muted-foreground",
                isSelected && "ring-2 ring-primary ring-inset",
                isReferenceDay && !isSelected && "bg-primary/5"
              )}
            >
              <span
                className={cn(
                  "mb-1 inline-flex size-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums sm:text-sm",
                  isReferenceDay && "bg-primary text-primary-foreground",
                  isSelected && !isReferenceDay && "bg-muted font-bold"
                )}
              >
                {format(day, "d")}
              </span>

              <DayEvents
                events={visible}
                hiddenCount={hiddenCount}
                inMonth={inMonth}
                onSelectEvent={onSelectEvent}
                onToggleComplete={onToggleComplete}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

function DayEvents({
  events,
  hiddenCount,
  inMonth,
  onSelectEvent,
  onToggleComplete,
}: {
  events: ScheduleEvent[]
  hiddenCount: number
  inMonth: boolean
  onSelectEvent: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
}) {
  if (events.length === 0) {
    return <span className="flex-1" aria-hidden />
  }

  return (
    <ul className="flex flex-1 flex-col gap-1 overflow-hidden" role="list">
      {events.map((event) => (
        <li key={event.id}>
          <div
            className={cn(
              "flex gap-0.5 rounded border border-border/60 bg-muted/30 sm:gap-1",
              !inMonth && "opacity-70",
              event.completed && "opacity-80"
            )}
          >
            <div
              className="flex shrink-0 items-start p-0.5 pt-1 sm:p-1"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <Checkbox
                className="size-3 sm:size-3.5"
                checked={event.completed}
                onCheckedChange={(checked) => onToggleComplete?.(event, checked)}
                aria-label={event.completed ? "완료 해제" : "완료"}
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onSelectEvent(event)
              }}
              className="min-w-0 flex-1 px-0.5 py-0.5 text-left transition-colors hover:bg-muted/60 sm:px-1 sm:py-1"
            >
              <p className="font-mono text-[0.6rem] leading-tight text-muted-foreground sm:text-[0.65rem]">
                {event.time}
              </p>
              <p className="line-clamp-2 text-[0.65rem] leading-snug font-medium sm:text-[0.7rem]">
                {event.title}
              </p>
              <p className="line-clamp-1 text-[0.6rem] text-muted-foreground sm:text-[0.65rem]">
                {event.department}
              </p>
            </button>
          </div>
        </li>
      ))}
      {hiddenCount > 0 ? (
        <li className="px-0.5 text-[0.65rem] font-medium text-muted-foreground">+{hiddenCount}건</li>
      ) : null}
    </ul>
  )
}