import { useState } from 'react'
import type { RecordData } from '../types/types'
import { getLocalDateString } from '../utils/date'

type TrainingCalendarProps = {
  recordDataList: RecordData[]
}

const weekDays = ['日', '月', '火', '水', '木', '金', '土']

const toLocalDateString = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export const TrainingCalendar = ({ recordDataList }: TrainingCalendarProps) => {
  const [displayMonth, setDisplayMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })

  const year = displayMonth.getFullYear()
  const month = displayMonth.getMonth()
  const firstDayOfWeek = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = getLocalDateString()
  const recordedDates = new Set(recordDataList.map(record => record.create_date))
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}-`
  const monthlyVisitCount = [...recordedDates].filter(date => date.startsWith(monthPrefix)).length

  const calendarDays = [
    ...Array.from<number | null>({ length: firstDayOfWeek }).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  const changeMonth = (amount: number) => {
    setDisplayMonth(current =>
      new Date(current.getFullYear(), current.getMonth() + amount, 1)
    )
  }

  return (
    <section
      className="mx-[10px] rounded-2xl border border-gray-200 bg-white p-3 text-gray-800"
      aria-label="月間トレーニングカレンダー"
    >
      {/* 月切り替え */}
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          className="flex size-11 cursor-pointer appearance-none items-center justify-center border-0 bg-transparent p-0 text-xl leading-none text-gray-400 transition-colors hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="前月へ"
          onClick={() => changeMonth(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className="text-center">
          <p className="text-base font-bold">
            {year}年{month + 1}月
          </p>
          <p className="text-xs text-gray-500" aria-live="polite">
            利用日数：<span className="font-semibold text-blue-600">{monthlyVisitCount}日</span>
          </p>
        </div>

        <button
          type="button"
          className="flex size-11 cursor-pointer appearance-none items-center justify-center border-0 bg-transparent p-0 text-xl leading-none text-gray-400 transition-colors hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="翌月へ"
          onClick={() => changeMonth(1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      {/* カレンダー */}
      <div className="grid grid-cols-7 gap-x-1 gap-y-1">
        {/* 曜日 */}
        {weekDays.map((day) => (
          <div
            key={day}
            className="py-1 text-center text-xs text-gray-500"
          >
            {day}
          </div>
        ))}

        {/* 日付 */}
        {calendarDays.map((day, index) => {
          if (day === null) {
            return (
              <div
                key={`empty-${index}`}
                className="h-10"
                aria-hidden="true"
              />
            )
          }

          const date = toLocalDateString(new Date(year, month, day))
          const isToday = date === today
          const hasRecord = recordedDates.has(date)

          return (
            <div
              key={date}
              className={`flex h-10 flex-col items-center justify-center rounded-[10px] ${
                isToday
                  ? 'bg-blue-600 text-white'
                  : hasRecord
                    ? 'bg-green-100 text-green-800'
                    : ''
              }`}
            >
              <time
                dateTime={date}
                aria-label={`${month + 1}月${day}日${isToday ? '、今日' : ''}${hasRecord ? '、トレーニング記録あり' : ''}`}
                className={`text-sm ${
                  isToday ? 'font-bold' : ''
                }`}
              >
                {day}
              </time>

              {/* 記録マーカー */}
              <span
                className={`mt-0.5 size-1 rounded-full ${
                  hasRecord
                    ? 'bg-green-600'
                    : 'invisible'
                }`}
                aria-hidden="true"
              />
            </div>
          )
        })}
      </div>

      {/* 凡例 */}
      <div className="mt-3 flex items-center gap-4 border-t border-gray-100 pt-3 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span className="size-2.5 rounded-full bg-blue-600" aria-hidden="true" />
          <span>本日</span>
        </div>

        <div className="flex items-center gap-1">
          <span className="size-2.5 rounded-full bg-green-600" aria-hidden="true" />
          <span>記録あり</span>
        </div>
      </div>
    </section>
  )
}