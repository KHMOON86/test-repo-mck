import { ScheduleDashboard } from "@/components/dashboard/schedule-dashboard"
import {
  getScheduleData,
  getScheduleSheetUrl,
} from "@/lib/sheets/fetch-schedule"
import { getReferenceDateIso } from "@/lib/schedule/reference-date"

function getRevalidateSeconds(): number {
  const raw = process.env.SCHEDULE_REVALIDATE_SECONDS
  const parsed = raw ? Number.parseInt(raw, 10) : 300
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 300
}

export default async function Page() {
  const { events, fetchedAt, error } = await getScheduleData()
  const referenceDateIso = getReferenceDateIso()

  return (
    <ScheduleDashboard
      events={events}
      referenceDateIso={referenceDateIso}
      fetchedAt={fetchedAt}
      revalidateSeconds={getRevalidateSeconds()}
      sheetUrl={getScheduleSheetUrl()}
      error={error}
    />
  )
}