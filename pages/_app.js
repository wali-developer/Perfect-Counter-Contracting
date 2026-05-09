import Head from 'next/head'
import { useRouter } from 'next/router'
import '../styles/fonts.css'
import '../styles/globals.css'

export default function App({ Component, pageProps }) {
    const router = useRouter()
    const currentLanguage = router.locale

    // useEffect(() => {
    //   let dir = currentLanguage == "ar" ? "rtl" : "ltr";
    //   let lang = currentLanguage == "ar" ? "ar" : "en";

    //   document.querySelector("html").setAttribute("dir", dir);
    //   document.querySelector("html").setAttribute("lang", lang);
    // }, [currentLanguage]);

    return (
        <>
            <Head>
                <title>Perfect Counter Contracting</title>
                <meta name='viewport' content='width=device-width, initial-scale=1' />

                <link rel='icon' type='image/png' href='/favicons/favicon-96x96.png' sizes='96x96' />
                <link rel='icon' type='image/svg+xml' href='/favicons/favicon.svg' />
                <link rel='shortcut icon' href='/favicons/favicon.ico' />
                <link rel='apple-touch-icon' sizes='180x180' href='/favicons/apple-touch-icon.png' />
                <meta name='apple-mobile-web-app-title' content='Perfect Counter ' />
                <link rel='manifest' href='/favicons/site.webmanifest' />

                <meta name='msapplication-TileColor' content='#da532c' />
                <meta name='theme-color' content='#ffffff'></meta>

                {/* fontawesome */}
                <link
                    rel='stylesheet'
                    href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css'
                    integrity='sha512-MV7K8+y+gLIBoVD59lQIYicR65iaqukzvf/nwasF0nqhPay5w/9lJmVM2hMDcnK1OnMGCdVK+iQrJ7lzPJQd1w=='
                    crossorigin='anonymous'
                    referrerpolicy='no-referrer'
                />
            </Head>
            <>
                <Component {...pageProps} />
            </>
        </>
    )
}
