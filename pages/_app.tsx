import '../styles/globals.css'
import { AppProps } from 'next/app'
import Head from 'next/head'
import { GoogleFonts } from 'next-google-fonts'

import { Provider } from 'next-auth/client'
import { ToastProvider } from 'react-toast-notifications'

const title = 'Radio'
const description = 'Vinyyliradio wip'

export default function App({ Component, pageProps }: AppProps) {
    return (
        <Provider session={pageProps.session}>
            <ToastProvider>
                <GoogleFonts href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700&display=swap" />
                <Head>
                    <meta name="theme-color" content="#ffdd00" />
                    <meta name="apple-mobile-web-app-status-bar" content="#ffdd00" />
                    <meta name="og:title" content={title} />
                    <meta httpEquiv="x-ua-compatible" content="ie=edge" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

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
            </ToastProvider>
        </Provider>
    )
}
