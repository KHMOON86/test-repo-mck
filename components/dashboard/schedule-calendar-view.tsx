"use client"

import * as React from "react"
import { parseISO } from "date-fns"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { formatEventDateHeader } from "@/lib/schedule/format"
import { MonthScheduleGrid } from "@/components/dashboard/month-schedule-grid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EventListItem } from "@/components/dashboard/event-list-item"

interface ScheduleCalendarViewProps {
  events: ScheduleEvent[]
  referenceDateIso: string
  onSelectEvent: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
}

export function ScheduleCalendarView({
  events,
  referenceDateIso,
  onSelectEvent,
  onToggleComplete,
}: ScheduleCalendarViewProps) {
  const [month, setMonth] = React.useState<Date>(() => parseISO(referenceDateIso))
  const [selectedDate, setSelectedDate] = React.useState<string>(referenceDateIso)

  const selectedEvents = React.useMemo(
    () => events.filter((e) => e.date === selectedDate),
    [events, selectedDate]
  )

  return (
    <div className="flex flex-col gap-6 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(17rem,22rem)]">
      <Card className="w-full">
        <CardContent className="pt-4 sm:px-4 sm:pb-4">
          <MonthScheduleGrid
            events={events}
            month={month}
            onMonthChange={setMonth}
            selectedDateIso={selectedDate}
            onSelectDate={setSelectedDate}
            onSelectEvent={onSelectEvent}
            onToggleComplete={onToggleComplete}
            referenceDateIso={referenceDateIso}
          />
        </CardContent>
      </Card>

      <Card className="h-fit xl:sticky xl:top-6">
        <CardHeader className="pb-2">
          <CardTitle className="font-heading text-base">
            {formatEventDateHeader(selectedDate)}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {selectedEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground">이 날짜에 일정이 없습니다.</p>
          ) : (
            selectedEvents.map((event) => (
              <EventListItem
                key={event.id}
                event={event}
                onSelect={onSelectEvent}
                onToggleComplete={onToggleComplete}
              />
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}