import '@mantine/core/styles.css'
import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { MantineProvider, createTheme } from '@mantine/core'
import NoSsr from '@/components/NoSsr'
import { serif } from '@/styles/fonts'
import '@/util/i18n'

const theme = createTheme({
  fontFamily: `${serif.style.fontFamily}, Georgia, serif`,
  headings: { fontFamily: `${serif.style.fontFamily}, Georgia, serif` },
  black: '#1f2937',
  defaultRadius: 'sm',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NoSsr>
      <MantineProvider theme={theme} forceColorScheme="light">
        <Component {...pageProps} />
      </MantineProvider>
    </NoSsr>
  )
}
