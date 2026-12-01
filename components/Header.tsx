import { Box } from '@mantine/core'
import classes from '@/styles/Header.module.css'
import { pageConfig } from '@/uptime.config'
import { PageConfigLink } from '@/types/config'
import { useTranslation } from 'react-i18next'

function BrandMark() {
  return (
    <svg className={classes.mark} viewBox="0 0 32 32" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="4.2" strokeLinecap="round">
        <line x1="16" y1="3" x2="16" y2="29" />
        <line x1="4.7" y1="9.5" x2="27.3" y2="22.5" />
        <line x1="4.7" y1="22.5" x2="27.3" y2="9.5" />
      </g>
    </svg>
  )
}

export default function Header({ style }: { style?: React.CSSProperties }) {
  const { t } = useTranslation('common')
  const linkToElement = (link: PageConfigLink, i: number) => {
    return (
      <a
        key={i}
        href={link.link}
        target={link.link.startsWith('/') ? undefined : '_blank'}
        className={link.highlight ? classes.button : classes.link}
      >
        {link.label}
      </a>
    )
  }

  const links = [{ label: t('Incidents'), link: '/incidents' }, ...(pageConfig.links || [])]
  const mobileLinks = links.filter((link) => link.highlight || link.link.startsWith('/'))

  return (
    <header className={classes.header} style={style}>
      <div className={classes.inner}>
        <a
          className={classes.brand}
          href={location.pathname == '/' ? 'https://github.com/lyc8503/UptimeFlare' : '/'}
          target={location.pathname == '/' ? '_blank' : undefined}
        >
          {pageConfig.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={classes.logoImage} src={pageConfig.logo} alt="logo" />
          ) : (
            <BrandMark />
          )}
          <h1 className={classes.title}>{pageConfig.title}</h1>
        </a>

        <Box component="nav" visibleFrom="sm">
          <div className={classes.links}>{links.map(linkToElement)}</div>
        </Box>
        <Box component="nav" hiddenFrom="sm">
          <div className={classes.links}>{mobileLinks.map(linkToElement)}</div>
        </Box>
      </div>
    </header>
  )
}
