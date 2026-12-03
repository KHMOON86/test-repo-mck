"use client"

import { parseISO } from "date-fns"

import type { ScheduleEvent } from "@/lib/schedule/types"
import type { ToggleCompletedHandler } from "@/hooks/use-completion-overrides"
import { formatEventDateHeader } from "@/lib/schedule/format"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EventListItem } from "@/components/dashboard/event-list-item"

interface TodayBannerProps {
  referenceDateIso: string
  events: ScheduleEvent[]
  onSelectEvent: (event: ScheduleEvent) => void
  onToggleComplete?: ToggleCompletedHandler
}

export function TodayBanner({
  referenceDateIso,
  events,
  onSelectEvent,
  onToggleComplete,
}: TodayBannerProps) {
  const todayEvents = events.filter((e) => e.date === referenceDateIso)

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background">
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-xl">오늘 일정</CardTitle>
        <CardDescription>{formatEventDateHeader(referenceDateIso)}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {todayEvents.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            오늘({parseISO(referenceDateIso).toLocaleDateString("ko-KR")}) 등록된 일정이 없습니다.
          </p>
        ) : (
          todayEvents.map((event) => (
            <EventListItem
              key={event.id}
              event={event}
              onSelect={onSelectEvent}
              onToggleComplete={onToggleComplete}
              compact
            />
          ))
        )}
      </CardContent>
    </Card>
  )
}