import { pageConfig } from '@/uptime.config'
import classes from '@/styles/StatusPage.module.css'

export default function Footer() {
  const defaultFooter =
    '<p style="text-align: center; font-size: 12px; margin-top: 10px;"> Open-source monitoring and status page powered by <a href="https://github.com/lyc8503/UptimeFlare" target="_blank">UptimeFlare</a>, made with ❤ by <a href="https://github.com/lyc8503" target="_blank">lyc8503</a>. </p>'

  return (
    <footer className={classes.container}>
      <div
        className={classes.footer}
        dangerouslySetInnerHTML={{ __html: pageConfig.customFooter ?? defaultFooter }}
      />
    </footer>
  )
}
