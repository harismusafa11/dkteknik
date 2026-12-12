import Script from "next/script";

const GA_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/;
const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{5,12}$/;

/**
 * Zero-overhead analytics integration with strict ID allowlist validation.
 * Scripts only mount when corresponding environment variables are configured
 * and match official Google Analytics / Tag Manager ID formats.
 */
export function AnalyticsScripts() {
  const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
  const rawGtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? "";

  const gaId = GA_ID_PATTERN.test(rawGaId) ? rawGaId : "";
  const gtmId = GTM_ID_PATTERN.test(rawGtmId) ? rawGtmId : "";

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      )}
    </>
  );
}
