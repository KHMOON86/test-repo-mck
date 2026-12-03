"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { countByDepartment } from "@/lib/schedule/stats"
import type { ScheduleEvent } from "@/lib/schedule/types"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const chartConfig = {
  count: {
    label: "일정 수",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

interface DepartmentChartProps {
  events: ScheduleEvent[]
}

export function DepartmentChart({ events }: DepartmentChartProps) {
  const data = countByDepartment(events).slice(0, 8)

  if (data.length === 0) return null

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="font-heading text-base">부서별 일정</CardTitle>
        <CardDescription>상위 {data.length}개 부서 기준</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-[5/3] h-48 w-full max-h-56">
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 8 }}>
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="department"
              type="category"
              width={100}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) =>
                value.length > 10 ? `${value.slice(0, 10)}…` : value
              }
            />
            <XAxis type="number" hide />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}