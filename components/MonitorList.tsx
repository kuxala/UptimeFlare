import { MonitorState, MonitorTarget } from '@/types/config'
import { Accordion } from '@mantine/core'
import MonitorDetail from './MonitorDetail'
import { pageConfig } from '@/uptime.config'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import classes from '@/styles/StatusPage.module.css'
import { useVisibleDays } from './DetailBar'

function countDownCount(state: MonitorState, ids: string[]) {
  let downCount = 0
  for (let id of ids) {
    if (state.incident[id] === undefined || state.incident[id].length === 0) {
      continue
    }

    if (state.incident[id].slice(-1)[0].end === null) {
      downCount++
    }
  }
  return downCount
}

function getStatusTextColor(state: MonitorState, ids: string[]) {
  let downCount = countDownCount(state, ids)
  if (downCount === 0) {
    return 'var(--sp-status-green)'
  } else if (downCount === ids.length) {
    return 'var(--sp-brick)'
  } else {
    return 'var(--sp-amber)'
  }
}

export default function MonitorList({
  monitors,
  state,
}: {
  monitors: MonitorTarget[]
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const visibleDays = useVisibleDays()
  const group = pageConfig.group
  const groupedMonitor = group && Object.keys(group).length > 0
  let content

  // Load expanded groups from localStorage
  const savedExpandedGroups = localStorage.getItem('expandedGroups')
  const expandedInitial = savedExpandedGroups
    ? JSON.parse(savedExpandedGroups)
    : Object.keys(group || {})
  const [expandedGroups, setExpandedGroups] = useState<string[]>(expandedInitial)
  useEffect(() => {
    localStorage.setItem('expandedGroups', JSON.stringify(expandedGroups))
  }, [expandedGroups])

  if (groupedMonitor) {
    // Grouped monitors
    content = (
      <Accordion
        multiple
        defaultValue={Object.keys(group)}
        variant="default"
        chevronPosition="left"
        classNames={{
          item: classes.groupItem,
          control: classes.groupControl,
          label: classes.groupLabel,
          content: classes.groupContent,
          panel: classes.groupPanel,
        }}
        value={expandedGroups}
        onChange={(values) => setExpandedGroups(values)}
      >
        {Object.keys(group).map((groupName) => (
          <Accordion.Item key={groupName} value={groupName}>
            <Accordion.Control>
              <div className={classes.groupTitle}>
                <div>{groupName}</div>
                <span
                  className={classes.status}
                  style={{ color: getStatusTextColor(state, group[groupName]) }}
                >
                  {group[groupName].length - countDownCount(state, group[groupName])}/
                  {group[groupName].length} {t('Operational')}
                </span>
              </div>
            </Accordion.Control>
            <Accordion.Panel>
              {monitors
                .filter((monitor) => group[groupName].includes(monitor.id))
                .sort((a, b) => group[groupName].indexOf(a.id) - group[groupName].indexOf(b.id))
                .map((monitor) => (
                  <div key={monitor.id} className={classes.row}>
                    <MonitorDetail monitor={monitor} state={state} />
                  </div>
                ))}
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    )
  } else {
    // Ungrouped monitors
    content = monitors.map((monitor) => (
      <div key={monitor.id} className={classes.row}>
        <MonitorDetail monitor={monitor} state={state} />
      </div>
    ))
  }

  return (
    <div className={classes.container}>
      <div className={classes.caption}>
        {t('Uptime over the past days', {
          days: visibleDays,
          defaultValue: 'Uptime over the past {{days}} days.',
        })}
      </div>
      <div className={classes.list}>{content}</div>
    </div>
  )
}
