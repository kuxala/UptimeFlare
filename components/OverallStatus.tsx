import { MaintenanceConfig, MonitorTarget } from '@/types/config'
import { Collapse } from '@mantine/core'
import { useEffect, useState } from 'react'
import MaintenanceAlert from './MaintenanceAlert'
import { useTranslation } from 'react-i18next'
import classes from '@/styles/StatusPage.module.css'

type BannerStatus = 'none' | 'major' | 'operational' | 'partial'

function useWindowVisibility() {
  const [isVisible, setIsVisible] = useState(true)
  useEffect(() => {
    const handleVisibilityChange = () => setIsVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])
  return isVisible
}

export default function OverallStatus({
  state,
  maintenances,
  monitors,
}: {
  state: { overallUp: number; overallDown: number; lastUpdate: number }
  maintenances: MaintenanceConfig[]
  monitors: MonitorTarget[]
}) {
  const { t } = useTranslation('common')
  let statusString = ''
  let bannerStatus: BannerStatus = 'partial'
  if (state.overallUp === 0 && state.overallDown === 0) {
    statusString = t('No data yet')
    bannerStatus = 'none'
  } else if (state.overallUp === 0) {
    statusString = t('All systems not operational')
    bannerStatus = 'major'
  } else if (state.overallDown === 0) {
    statusString = t('All systems operational')
    bannerStatus = 'operational'
  } else {
    statusString = t('Some systems not operational', {
      down: state.overallDown,
      total: state.overallUp + state.overallDown,
    })
  }

  const [openTime] = useState(Math.round(Date.now() / 1000))
  const [currentTime, setCurrentTime] = useState(Math.round(Date.now() / 1000))
  const isWindowVisible = useWindowVisibility()
  const [expandUpcoming, setExpandUpcoming] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isWindowVisible) return
      if (currentTime - state.lastUpdate > 300 && currentTime - openTime > 30) {
        window.location.reload()
      }
      setCurrentTime(Math.round(Date.now() / 1000))
    }, 1000)
    return () => clearInterval(interval)
  })

  const now = new Date()

  const activeMaintenances: (Omit<MaintenanceConfig, 'monitors'> & {
    monitors?: MonitorTarget[]
  })[] = maintenances
    .filter((m) => now >= new Date(m.start) && (!m.end || now <= new Date(m.end)))
    .map((maintenance) => ({
      ...maintenance,
      monitors: maintenance.monitors?.map(
        (monitorId) => monitors.find((mon) => monitorId === mon.id)!
      ),
    }))

  const upcomingMaintenances: (Omit<MaintenanceConfig, 'monitors'> & {
    monitors?: (MonitorTarget | undefined)[]
  })[] = maintenances
    .filter((m) => now < new Date(m.start))
    .map((maintenance) => ({
      ...maintenance,
      monitors: maintenance.monitors?.map(
        (monitorId) => monitors.find((mon) => monitorId === mon.id)!
      ),
    }))

  return (
    <div className={classes.container}>
      <div className={classes.banner} data-status={bannerStatus}>
        {statusString}
      </div>
      <div className={classes.meta}>
        {t('Last updated on', {
          date: new Date(state.lastUpdate * 1000).toLocaleString(),
          seconds: currentTime - state.lastUpdate,
        })}
      </div>

      {/* Upcoming Maintenance */}
      {upcomingMaintenances.length > 0 && (
        <>
          <div className={classes.meta}>
            {t('upcoming maintenance', { count: upcomingMaintenances.length })}{' '}
            <span className={classes.metaLink} onClick={() => setExpandUpcoming(!expandUpcoming)}>
              {expandUpcoming ? t('Hide') : t('Show')}
            </span>
          </div>

          <Collapse in={expandUpcoming}>
            {upcomingMaintenances.map((maintenance, idx) => (
              <MaintenanceAlert key={`upcoming-${idx}`} maintenance={maintenance} upcoming />
            ))}
          </Collapse>
        </>
      )}

      {/* Active Maintenance */}
      {activeMaintenances.map((maintenance, idx) => (
        <MaintenanceAlert key={`active-${idx}`} maintenance={maintenance} />
      ))}
    </div>
  )
}
