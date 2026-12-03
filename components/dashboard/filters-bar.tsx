"use client"

import type { CompletionFilter } from "@/lib/schedule/types"
import type { ScheduleFilterState } from "@/lib/schedule/filters"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { RiSearchLine } from "@remixicon/react"

interface FiltersBarProps {
  filters: ScheduleFilterState
  departments: string[]
  onChange: (next: ScheduleFilterState) => void
}

export function FiltersBar({ filters, departments, onChange }: FiltersBarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <RiSearchLine
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          className="pl-9"
          placeholder="일정, 부서, 비고 검색…"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          aria-label="일정 검색"
        />
      </div>

      <Select
        value={filters.department}
        onValueChange={(department) => {
          if (department == null) return
          onChange({ ...filters, department })
        }}
      >
        <SelectTrigger className="w-full lg:w-48" aria-label="부서 필터">
          <SelectValue placeholder="부서" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 부서</SelectItem>
          {departments.map((dept) => (
            <SelectItem key={dept} value={dept}>
              {dept}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <ToggleGroup
        variant="outline"
        value={[filters.completion]}
        onValueChange={(values) => {
          const next = values[0]
          if (!next) return
          onChange({ ...filters, completion: next as CompletionFilter })
        }}
        className="w-full justify-start lg:w-auto"
        aria-label="완료 상태 필터"
      >
        <ToggleGroupItem value="all" className="flex-1 lg:flex-none" aria-label="전체">
          전체
        </ToggleGroupItem>
        <ToggleGroupItem value="pending" className="flex-1 lg:flex-none" aria-label="진행중">
          진행중
        </ToggleGroupItem>
        <ToggleGroupItem value="completed" className="flex-1 lg:flex-none" aria-label="완료">
          완료
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}