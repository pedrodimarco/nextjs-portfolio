import '../styles/globals.css';
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import Script from "next/script";

function MyApp({ Component, pageProps }) {
  return (
    <>
    <Component {...pageProps} />
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id="1b0c5990-f604-4b38-9f9b-7df87d6ac669"
      strategy="afterInteractive"
    />
    <SpeedInsights />
    <Analytics />
    </>
  )
    
}

export default MyApp
