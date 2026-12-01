import { Tooltip } from '@mantine/core'
import { MonitorState, MonitorTarget } from '@/types/config'
import DetailChart from './DetailChart'
import DetailBar from './DetailBar'
import { maintenances } from '@/uptime.config'
import { useTranslation } from 'react-i18next'
import classes from '@/styles/StatusPage.module.css'

type MonitorStatus = 'operational' | 'maintenance' | 'down'

export default function MonitorDetail({
  monitor,
  state,
}: {
  monitor: MonitorTarget
  state: MonitorState
}) {
  const { t } = useTranslation('common')

  if (!state.latency[monitor.id])
    return (
      <>
        <div className={classes.name}>{monitor.name}</div>
        <div className={classes.noData}>{t('No data available')}</div>
      </>
    )

  let status: MonitorStatus =
    state.incident[monitor.id].slice(-1)[0].end === null ? 'down' : 'operational'

  // Hide real status if monitor is in maintenance
  const now = new Date()
  const hasMaintenance = maintenances
    .filter((m) => now >= new Date(m.start) && (!m.end || now <= new Date(m.end)))
    .find((maintenance) => maintenance.monitors?.includes(monitor.id))
  if (hasMaintenance) status = 'maintenance'

  const statusLabel: Record<MonitorStatus, string> = {
    operational: t('Operational'),
    maintenance: t('Under maintenance', { defaultValue: 'Under maintenance' }),
    down: t('Major outage', { defaultValue: 'Major outage' }),
  }

  // Conditionally render monitor name with or without hyperlink based on monitor.url presence
  const monitorNameElement = (
    <div className={classes.name}>
      {monitor.statusPageLink ? (
        <a href={monitor.statusPageLink} target="_blank">
          {monitor.name}
        </a>
      ) : (
        monitor.name
      )}
    </div>
  )

  return (
    <>
      <div className={classes.rowTop}>
        {monitor.tooltip ? (
          <Tooltip label={monitor.tooltip}>{monitorNameElement}</Tooltip>
        ) : (
          monitorNameElement
        )}

        <span className={classes.status} data-status={status}>
          {statusLabel[status]}
        </span>
      </div>

      <DetailBar monitor={monitor} state={state} />
      {!monitor.hideLatencyChart && (
        <div className={classes.chart}>
          <DetailChart monitor={monitor} state={state} />
        </div>
      )}
    </>
  )
}
