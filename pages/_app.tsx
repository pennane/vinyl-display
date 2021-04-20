import '../styles/globals.css'
import { AppProps } from 'next/app'
import Head from 'next/head'

const title = 'Radio'
const description = 'Vinyyliradio wip'

export default function App({ Component, pageProps }: AppProps) {
    return (
        <>
            <Head>
                <meta name="theme-color" content="#ffdd00" />
                <meta name="apple-mobile-web-app-status-bar" content="#ffdd00" />
                <meta name="og:title" content={title} />

                <link rel="icon" href="/icon.jpg" />

                <title>{title}</title>

                {description && (
                    <>
                        <meta name="og:description" content={description} />
                        <meta name="description" content={description} />
                    </>
                )}
            </Head>
            <Component {...pageProps} id="app" />
        </>
    )
}
