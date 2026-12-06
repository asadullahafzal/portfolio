import Script from "next/script";
import { site } from "@/data/profile";

// Google Analytics 4 (property "asadullahafzal.com", stream "Portfolio").
// lazyOnload: gtag.js (~60 KB) loads once the page is idle, so it never delays the
// first paint or the hero. Enhanced measurement in GA counts client-side navigations
// as page views, so no router hook is needed. Production only.
export default function Analytics() {
  const id = site.gaMeasurementId;
  if (process.env.NODE_ENV !== "production" || !id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      <Script id="ga-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
