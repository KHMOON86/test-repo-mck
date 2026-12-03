"use client"

import type { ScheduleStats } from "@/lib/schedule/stats"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface StatsOverviewProps {
  stats: ScheduleStats
}

function StatCard({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <Card size="sm">
      <CardHeader className="pb-1">
        <CardTitle className="text-xs font-normal text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-2xl font-semibold tabular-nums">{value}</p>
        {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
      </CardContent>
    </Card>
  )
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="이번 달 전체" value={stats.totalInMonth} />
      <StatCard label="완료" value={stats.completed} />
      <StatCard label="미완료" value={stats.pending} />
      <StatCard
        label="7일 내 미완료"
        value={stats.pendingNext7Days}
        hint="오늘부터 7일 이내"
      />
    </div>
  )
}