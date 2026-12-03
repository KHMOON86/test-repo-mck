"use client"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { formatEventDateHeader } from "@/lib/schedule/format"
import { EventListItem } from "@/components/dashboard/event-list-item"

interface AgendaViewProps {
  events: ScheduleEvent[]
  onSelectEvent: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
}

export function AgendaView({ events, onSelectEvent, onToggleComplete }: AgendaViewProps) {
  const byDate = new Map<string, ScheduleEvent[]>()
  for (const event of events) {
    const list = byDate.get(event.date) ?? []
    list.push(event)
    byDate.set(event.date, list)
  }

  const dates = Array.from(byDate.keys()).sort()

  if (dates.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        조건에 맞는 일정이 없습니다. 필터를 조정해 보세요.
      </p>
    )
  }

  return (
    <div className="space-y-8">
      {dates.map((date) => (
        <section key={date}>
          <div className="mb-3 flex flex-wrap items-baseline gap-2">
            <h2 className="font-heading text-base font-medium">{formatEventDateHeader(date)}</h2>
            <span className="text-xs text-muted-foreground">
              {(byDate.get(date)?.length ?? 0)}건
            </span>
          </div>
          <AgendaDayList
            events={byDate.get(date) ?? []}
            onSelect={onSelectEvent}
            onToggleComplete={onToggleComplete}
          />
        </section>
      ))}
    </div>
  )
}

function AgendaDayList({
  events,
  onSelect,
  onToggleComplete,
}: {
  events: ScheduleEvent[]
  onSelect: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
}) {
  return (
    <ul className="space-y-2" role="list">
      {events.map((event) => (
        <li key={event.id}>
          <EventListItem
            event={event}
            onSelect={onSelect}
            onToggleComplete={onToggleComplete}
          />
        </li>
      ))}
    </ul>
  )
}