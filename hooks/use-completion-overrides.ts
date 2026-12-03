"use client"

import * as React from "react"

import type { ScheduleEvent } from "@/lib/schedule/types"
import {
  applyCompletionOverrides,
  loadCompletionOverrides,
  mergeToggleOverride,
  saveCompletionOverrides,
  type CompletionOverrides,
} from "@/lib/schedule/completion-overrides"

export function useCompletionOverrides(sheetEvents: ScheduleEvent[]) {
  const [overrides, setOverrides] = React.useState<CompletionOverrides>({})
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    setOverrides(loadCompletionOverrides())
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (!hydrated) return
    saveCompletionOverrides(overrides)
  }, [overrides, hydrated])

  const sheetById = React.useMemo(() => {
    const map = new Map<string, ScheduleEvent>()
    for (const event of sheetEvents) {
      map.set(event.id, event)
    }
    return map
  }, [sheetEvents])

  const events = React.useMemo(
    () => applyCompletionOverrides(sheetEvents, overrides),
    [sheetEvents, overrides]
  )

  const toggleCompleted = React.useCallback(
    (event: ScheduleEvent, completed: boolean) => {
      const sheetEvent = sheetById.get(event.id)
      const sheetCompleted = sheetEvent?.completed ?? event.completed
      setOverrides((prev) => mergeToggleOverride(prev, event, sheetCompleted, completed))
    },
    [sheetById]
  )

  return {
    events,
    toggleCompleted,
    hasLocalOverrides: Object.keys(overrides).length > 0,
  }
}

export type ToggleCompletedHandler = (event: ScheduleEvent, completed: boolean) => void