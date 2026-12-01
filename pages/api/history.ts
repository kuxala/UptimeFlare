import type { Env } from '@/worker/src'
import { workerConfig } from '@/uptime.config'
import { NextRequest } from 'next/server'
import { CompactedMonitorStateWrapper, getFromStore } from '@/worker/src/store'
import { MonitorState } from '@/types/config'

export const runtime = 'edge'

const HISTORY_DAYS = 90
const SECONDS_PER_DAY = 86400

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'public, max-age=60',
}

export interface HistoryDay {
  date: string
  uptime: number | null
  downtimeSeconds: number
}

export interface HistoryMonitor {
  id: string
  name: string
  up: boolean
  uptime90: number
  days: HistoryDay[]
}

export interface HistoryResponse {
  updatedAt: number
  overallUp: number
  overallDown: number
  monitors: HistoryMonitor[]
}

const overlapLen = (x1: number, x2: number, y1: number, y2: number): number =>
  Math.max(0, Math.min(x2, y2) - Math.max(x1, y1))

const round2 = (value: number): number => Math.round(value * 100) / 100

function buildMonitorHistory({
  state,
  monitorId,
  currentTime,
  todayStart,
}: {
  state: MonitorState
  monitorId: string
  currentTime: number
  todayStart: number
}): { days: HistoryDay[]; uptime90: number } {
  const incidents = state.incident[monitorId] ?? []
  const monitorStartTime = incidents.length > 0 ? incidents[0].start[0] : currentTime

  const days: HistoryDay[] = []
  let windowMonitorTime = 0
  let windowDownTime = 0

  for (let i = HISTORY_DAYS - 1; i >= 0; i--) {
    const dayStart = todayStart - i * SECONDS_PER_DAY
    const dayEnd = dayStart + SECONDS_PER_DAY

    const dayMonitorTime = overlapLen(dayStart, dayEnd, monitorStartTime, currentTime)
    let dayDownTime = 0
    for (const incident of incidents) {
      dayDownTime += overlapLen(dayStart, dayEnd, incident.start[0], incident.end ?? currentTime)
    }

    windowMonitorTime += dayMonitorTime
    windowDownTime += dayDownTime

    days.push({
      date: new Date(dayStart * 1000).toISOString().slice(0, 10),
      uptime:
        dayMonitorTime > 0 ? round2(((dayMonitorTime - dayDownTime) / dayMonitorTime) * 100) : null,
      downtimeSeconds: dayDownTime,
    })
  }

  const uptime90 =
    windowMonitorTime > 0
      ? round2(((windowMonitorTime - windowDownTime) / windowMonitorTime) * 100)
      : 100

  return { days, uptime90 }
}

export default async function handler(req: NextRequest): Promise<Response> {
  const compactedState = new CompactedMonitorStateWrapper(
    await getFromStore(process.env as unknown as Env, 'state')
  )

  if (compactedState.data.lastUpdate === 0) {
    return new Response(JSON.stringify({ error: 'No data available' }), {
      status: 500,
      headers,
    })
  }

  const state = compactedState.uncompact()
  const currentTime = Math.round(Date.now() / 1000)
  const todayStart = Math.floor(currentTime / SECONDS_PER_DAY) * SECONDS_PER_DAY

  const monitors: HistoryMonitor[] = workerConfig.monitors.map((monitor) => {
    const lastIncident = compactedState.getIncident(
      monitor.id,
      compactedState.incidentLen(monitor.id) - 1
    )
    const { days, uptime90 } = buildMonitorHistory({
      state,
      monitorId: monitor.id,
      currentTime,
      todayStart,
    })
    return {
      id: monitor.id,
      name: monitor.name,
      up: lastIncident?.end !== null,
      uptime90,
      days,
    }
  })

  const ret: HistoryResponse = {
    updatedAt: compactedState.data.lastUpdate,
    overallUp: compactedState.data.overallUp,
    overallDown: compactedState.data.overallDown,
    monitors,
  }

  return new Response(JSON.stringify(ret), { headers })
}
