// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: 'MilitarySpend Status',
  links: [
    { link: 'https://militaryspend.org', label: 'MilitarySpend.org', highlight: true },
    { link: 'https://militaryspend.org/about', label: 'About' },
  ],
  group: {
    'Site & data': ['homepage', 'data_page', 'api_conflict', 'api_aircraft'],
    'US–Iran war pages': [
      'us_iran_war',
      'iran_ceasefire',
      'iran_casualties',
      'us_iran_news',
      'iran_timeline',
    ],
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
      id: 'api_conflict',
      name: 'Conflict API',
      method: 'GET',
      target: 'https://militaryspend.org/api/conflict',
      // API returns 200 with an `error` field when upstream fails
      responseForbiddenKeyword: '"error":',
      statusPageLink: 'https://militaryspend.org/api/conflict',
      expectedCodes: [200],
      timeout: 20000,
      headers: {
        'User-Agent': 'UptimeFlare',
      },
    },
    {
      id: 'api_aircraft',
      name: 'Aircraft API',
      method: 'GET',
      target: 'https://militaryspend.org/api/aircraft',
      // API returns 200 with an `error` field when upstream fails
      responseForbiddenKeyword: '"error":',
      statusPageLink: 'https://militaryspend.org/api/aircraft',
      expectedCodes: [200],
      timeout: 20000,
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
  ],
  // notification: { ... } intentionally unset (see uptime.config.full.ts for options)
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
