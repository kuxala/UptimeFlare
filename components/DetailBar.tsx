import { MonitorState, MonitorTarget } from '@/types/config'
import { Tooltip, Modal } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import classes from '@/styles/StatusPage.module.css'
const moment = require('moment')
require('moment-precise-range-plugin')

// Number of daily bars shown: 90 on desktop, fewer on narrow screens so bars stay legible
export function useVisibleDays(): number {
  const isWide = useMediaQuery('(min-width: 48em)', true, { getInitialValueInEffect: false })
  const isMedium = useMediaQuery('(min-width: 30em)', true, { getInitialValueInEffect: false })
  if (isWide) return 90
  if (isMedium) return 60
  return 30
}

function getBarColor(percent: string): string {
  const value = Number(percent)
  if (Number.isNaN(value)) return 'var(--sp-grey-bar)'
  if (value >= 99.9) return 'var(--sp-green)'
  if (value >= 99) return 'var(--sp-amber)'
  if (value >= 95) return 'var(--sp-orange)'
  return 'var(--sp-brick)'
}

export default function DetailBar({
  monitor,
  state,
}: {
  monitor: MonitorTarget
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const visibleDays = useVisibleDays()
  const [modalOpened, setModalOpened] = useState(false)
  const [modalTitle, setModalTitle] = useState('')
  const [modelContent, setModelContent] = useState(<div />)

  const overlapLen = (x1: number, x2: number, y1: number, y2: number) => {
    return Math.max(0, Math.min(x2, y2) - Math.max(x1, y1))
  }

  const uptimePercentBars = []
  let windowMonitorTime = 0
  let windowDownTime = 0

  const currentTime = Math.round(Date.now() / 1000)
  const montiorStartTime = state.incident[monitor.id][0].start[0]

  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  for (let i = 89; i >= 0; i--) {
    const dayStart = Math.round(todayStart.getTime() / 1000) - i * 86400
    const dayEnd = dayStart + 86400

    const dayMonitorTime = overlapLen(dayStart, dayEnd, montiorStartTime, currentTime)
    let dayDownTime = 0

    let incidentReasons: string[] = []

    for (let incident of state.incident[monitor.id]) {
      const incidentStart = incident.start[0]
      const incidentEnd = incident.end ?? currentTime

      const overlap = overlapLen(dayStart, dayEnd, incidentStart, incidentEnd)
      dayDownTime += overlap

      // Incident history for the day
      if (overlap > 0) {
        for (let i = 0; i < incident.error.length; i++) {
          let partStart = incident.start[i]
          let partEnd =
            i === incident.error.length - 1 ? incident.end ?? currentTime : incident.start[i + 1]
          partStart = Math.max(partStart, dayStart)
          partEnd = Math.min(partEnd, dayEnd)

          if (overlapLen(dayStart, dayEnd, partStart, partEnd) > 0) {
            const startStr = new Date(partStart * 1000).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
            const endStr = new Date(partEnd * 1000).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
            incidentReasons.push(`[${startStr}-${endStr}] ${incident.error[i]}`)
          }
        }
      }
    }

    if (i < visibleDays) {
      windowMonitorTime += dayMonitorTime
      windowDownTime += dayDownTime
    }

    const dayPercent = (((dayMonitorTime - dayDownTime) / dayMonitorTime) * 100).toPrecision(4)

    uptimePercentBars.push(
      <Tooltip
        multiline
        key={i}
        events={{ hover: true, focus: false, touch: true }}
        label={
          Number.isNaN(Number(dayPercent)) ? (
            t('No Data')
          ) : (
            <>
              <div>
                {t('percent at date', {
                  percent: dayPercent,
                  date: new Date(dayStart * 1000).toLocaleDateString(),
                })}
              </div>
              {dayDownTime > 0 && (
                <div>
                  {t('Down for', {
                    duration: moment.preciseDiff(moment(0), moment(dayDownTime * 1000)),
                  })}
                </div>
              )}
            </>
          )
        }
      >
        <div
          className={classes.bar}
          style={{ background: getBarColor(dayPercent) }}
          data-clickable={dayDownTime > 0 || undefined}
          onClick={() => {
            if (dayDownTime > 0) {
              setModalTitle(
                t('incidents at', {
                  name: monitor.name,
                  date: new Date(dayStart * 1000).toLocaleDateString(),
                })
              )
              setModelContent(
                <>
                  {incidentReasons.map((reason, index) => (
                    <div key={index}>{reason}</div>
                  ))}
                </>
              )
              setModalOpened(true)
            }
          }}
        />
      </Tooltip>
    )
  }

  const windowPercent =
    windowMonitorTime > 0
      ? (((windowMonitorTime - windowDownTime) / windowMonitorTime) * 100).toFixed(2)
      : null

  return (
    <>
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title={modalTitle}
        size={'40em'}
      >
        {modelContent}
      </Modal>
      <div className={classes.bars}>{uptimePercentBars.slice(90 - visibleDays, 90)}</div>
      <div className={classes.barLegend}>
        <span>{t('days ago', { days: visibleDays, defaultValue: '{{days}} days ago' })}</span>
        <span className={classes.legendLine} />
        {windowPercent !== null && (
          <>
            <span>
              {t('percent uptime', {
                percent: windowPercent,
                defaultValue: '{{percent}} % uptime',
              })}
            </span>
            <span className={classes.legendLine} />
          </>
        )}
        <span>{t('Today', { defaultValue: 'Today' })}</span>
      </div>
    </>
  )
}
