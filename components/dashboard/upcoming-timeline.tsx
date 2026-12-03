"use client"

import { addDays, parseISO } from "date-fns"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { formatShortDate } from "@/lib/schedule/format"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventListItem } from "@/components/dashboard/event-list-item"

interface UpcomingTimelineProps {
  referenceDateIso: string
  events: ScheduleEvent[]
  onSelectEvent: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
}

export function UpcomingTimeline({
  referenceDateIso,
  events,
  onSelectEvent,
  onToggleComplete,
}: UpcomingTimelineProps) {
  const ref = parseISO(referenceDateIso)
  const end = addDays(ref, 7)

  const upcoming = events.filter((event) => {
    const d = parseISO(event.date)
    return d > ref && d <= end
  })

  const byDate = new Map<string, ScheduleEvent[]>()
  for (const event of upcoming) {
    const list = byDate.get(event.date) ?? []
    list.push(event)
    byDate.set(event.date, list)
  }

  const dates = Array.from(byDate.keys()).sort()

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-lg">다음 7일</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {dates.length === 0 ? (
          <p className="text-sm text-muted-foreground">다가오는 일주일에 예정된 일정이 없습니다.</p>
        ) : (
          dates.map((date) => (
            <section key={date} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {formatShortDate(date)}
              </h3>
              <div className="space-y-2 border-l-2 border-primary/30 pl-4">
                {(byDate.get(date) ?? []).map((event) => (
                  <EventListItem
                    key={event.id}
                    event={event}
                    onSelect={onSelectEvent}
                    onToggleComplete={onToggleComplete}
                    compact
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </CardContent>
    </Card>
  )
}