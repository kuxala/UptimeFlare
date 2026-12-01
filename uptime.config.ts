// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: 'MilitarySpend Status',
  links: [
    { link: 'https://militaryspend.org', label: 'MilitarySpend.org', highlight: true },
    { link: 'https://militaryspend.org/about', label: 'About' },
  ],
  group: {
    'Site & data': ['homepage', 'data_page'],
    'US–Iran war pages': [
      'us_iran_war',
      'iran_ceasefire',
      'iran_casualties',
      'us_iran_news',
      'iran_timeline',
    ],
    'Daily updaters': ['updater_ukraine', 'updater_iran'],
  },
}

const workerConfig: WorkerConfig = {
  monitors: [
    {
      id: 'homepage',
      name: 'militaryspend.org',
      method: 'GET',
      target: 'https://militaryspend.org',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org"',
      statusPageLink: 'https://militaryspend.org',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'data_page',
      name: 'Data explorer (/data)',
      method: 'GET',
      target: 'https://militaryspend.org/data',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org/data"',
      statusPageLink: 'https://militaryspend.org/data',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'us_iran_war',
      name: 'US–Iran War',
      method: 'GET',
      target: 'https://militaryspend.org/us-iran-war',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org/us-iran-war"',
      statusPageLink: 'https://militaryspend.org/us-iran-war',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'iran_ceasefire',
      name: 'Iran ceasefire status',
      method: 'GET',
      target: 'https://militaryspend.org/iran-ceasefire-status',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org/iran-ceasefire-status"',
      statusPageLink: 'https://militaryspend.org/iran-ceasefire-status',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'iran_casualties',
      name: 'Iran war casualties',
      method: 'GET',
      target: 'https://militaryspend.org/iran-war-casualties',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org/iran-war-casualties"',
      statusPageLink: 'https://militaryspend.org/iran-war-casualties',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'us_iran_news',
      name: 'US–Iran war news',
      method: 'GET',
      target: 'https://militaryspend.org/us-iran-war-news',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org/us-iran-war-news"',
      statusPageLink: 'https://militaryspend.org/us-iran-war-news',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'iran_timeline',
      name: 'Iran war timeline',
      method: 'GET',
      target: 'https://militaryspend.org/iran-war-timeline',
      // must be the prerendered page itself, not the SPA fallback
      responseKeyword: 'rel="canonical" href="https://militaryspend.org/iran-war-timeline"',
      statusPageLink: 'https://militaryspend.org/iran-war-timeline',
      expectedCodes: [200],
      timeout: 10000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'updater_ukraine',
      name: 'Ukraine daily feed',
      method: 'GET',
      target: 'https://militaryspend.org/api/freshness',
      tooltip: 'Fails when the daily Ukraine loss feed is older than ~2 days',
      // /api/freshness emits this token only when the updater is late
      responseForbiddenKeyword: 'STALE_UKRAINE_FEED',
      responseKeyword: '"ukraine_feed"',
      expectedCodes: [200],
      timeout: 10000,
      headers: { 'User-Agent': 'UptimeFlare' },
    },
    {
      id: 'updater_iran',
      name: 'Iran daily update',
      method: 'GET',
      target: 'https://militaryspend.org/api/freshness',
      tooltip: 'Fails when the daily Iran/Ukraine content update has not run for 30h',
      responseForbiddenKeyword: 'STALE_IRAN_DAILY',
      responseKeyword: '"iran_daily"',
      expectedCodes: [200],
      timeout: 10000,
      headers: { 'User-Agent': 'UptimeFlare' },
    },
  ],
  // notification: { ... } intentionally unset (see uptime.config.full.ts for options)
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
