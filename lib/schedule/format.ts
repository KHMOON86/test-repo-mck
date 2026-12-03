import { format, parseISO } from "date-fns"
import { ko } from "date-fns/locale"

export function formatEventDateHeader(dateIso: string): string {
  return format(parseISO(dateIso), "M월 d일 EEEE", { locale: ko })
}

export function formatShortDate(dateIso: string): string {
  return format(parseISO(dateIso), "M월 d일 (EEE)", { locale: ko })
}

export function formatMonthYear(date: Date): string {
  return format(date, "yyyy년 M월", { locale: ko })
}