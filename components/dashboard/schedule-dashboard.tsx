"use client"

import * as React from "react"
import { format, parseISO } from "date-fns"

import type { ScheduleEvent } from "@/lib/schedule/types"
import {
  filterScheduleEvents,
  getUniqueDepartments,
  type ScheduleFilterState,
} from "@/lib/schedule/filters"
import { computeScheduleStats } from "@/lib/schedule/stats"
import { useCompletionOverrides } from "@/hooks/use-completion-overrides"
import { AgendaView } from "@/components/dashboard/agenda-view"
import { DepartmentChart } from "@/components/dashboard/department-chart"
import { EventDetailSheet } from "@/components/dashboard/event-detail-sheet"
import { FiltersBar } from "@/components/dashboard/filters-bar"
import { ScheduleCalendarView } from "@/components/dashboard/schedule-calendar-view"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { TodayBanner } from "@/components/dashboard/today-banner"
import { UpcomingTimeline } from "@/components/dashboard/upcoming-timeline"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RiAlertLine } from "@remixicon/react"

interface ScheduleDashboardProps {
  events: ScheduleEvent[]
  referenceDateIso: string
  fetchedAt: string
  revalidateSeconds: number
  sheetUrl: string
  error?: string
}

const defaultFilters: ScheduleFilterState = {
  query: "",
  department: "all",
  completion: "all",
}

export function ScheduleDashboard({
  events: sheetEvents,
  referenceDateIso,
  fetchedAt,
  revalidateSeconds,
  sheetUrl,
  error,
}: ScheduleDashboardProps) {
  const [filters, setFilters] = React.useState<ScheduleFilterState>(defaultFilters)
  const [selectedEvent, setSelectedEvent] = React.useState<ScheduleEvent | null>(null)
  const [detailOpen, setDetailOpen] = React.useState(false)

  const { events, toggleCompleted, hasLocalOverrides } = useCompletionOverrides(sheetEvents)

  const departments = React.useMemo(() => getUniqueDepartments(events), [events])

  const filteredEvents = React.useMemo(
    () => filterScheduleEvents(events, filters),
    [events, filters]
  )

  const stats = React.useMemo(
    () => computeScheduleStats(events, referenceDateIso),
    [events, referenceDateIso]
  )

  const handleSelectEvent = React.useCallback((event: ScheduleEvent) => {
    setSelectedEvent(event)
    setDetailOpen(true)
  }, [])

  const handleToggleComplete = React.useCallback(
    (event: ScheduleEvent, completed: boolean) => {
      toggleCompleted(event, completed)
      setSelectedEvent((prev) => (prev?.id === event.id ? { ...prev, completed } : prev))
    },
    [toggleCompleted]
  )

  const fetchedLabel = format(parseISO(fetchedAt), "yyyy.MM.dd HH:mm")

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col gap-6 p-4 pb-10 md:p-8">
      <header className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          일정 대시보드
        </h1>
        <p className="text-sm text-muted-foreground">
          스프레드시트 기준 · 마지막 갱신 {fetchedLabel} (약 {revalidateSeconds}초마다 갱신)
        </p>
        {hasLocalOverrides ? (
          <p className="text-xs text-muted-foreground">
            완료 체크 중 일부는 이 브라우저에만 저장된 값입니다 (시트와 다를 수 있음).
          </p>
        ) : null}
      </header>

      {error ? (
        <Alert variant="destructive">
          <RiAlertLine className="size-4" />
          <AlertTitle>데이터를 불러오지 못했습니다</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <StatsOverview stats={stats} />

      <FiltersBar filters={filters} departments={departments} onChange={setFilters} />

      <div className="grid gap-6 lg:grid-cols-2">
        <TodayBanner
          referenceDateIso={referenceDateIso}
          events={filteredEvents}
          onSelectEvent={handleSelectEvent}
          onToggleComplete={handleToggleComplete}
        />
        <UpcomingTimeline
          referenceDateIso={referenceDateIso}
          events={filteredEvents}
          onSelectEvent={handleSelectEvent}
          onToggleComplete={handleToggleComplete}
        />
      </div>

      <DepartmentChart events={filteredEvents} />

      <Tabs defaultValue="agenda" className="w-full">
        <TabsList className="w-full justify-start sm:w-auto">
          <TabsTrigger value="agenda">아젠다</TabsTrigger>
          <TabsTrigger value="calendar">달력</TabsTrigger>
        </TabsList>
        <TabsContent value="agenda" className="mt-4">
          <AgendaView
            events={filteredEvents}
            onSelectEvent={handleSelectEvent}
            onToggleComplete={handleToggleComplete}
          />
        </TabsContent>
        <TabsContent value="calendar" className="mt-4">
          <ScheduleCalendarView
            events={filteredEvents}
            referenceDateIso={referenceDateIso}
            onSelectEvent={handleSelectEvent}
            onToggleComplete={handleToggleComplete}
          />
        </TabsContent>
      </Tabs>

      <EventDetailSheet
        event={selectedEvent}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        sheetUrl={sheetUrl}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  )
}