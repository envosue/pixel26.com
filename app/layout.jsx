import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import ScrollReveal from './components/ScrollReveal';
import UTMCapture from './components/UTMCapture';
import CookieBanner from './components/CookieBanner';

export const metadata = {
  metadataBase: new URL('https://pixel26.com'),
  title: {
    default: 'Pixel26 | Get found. Get booked. Get them back.',
    template: '%s | Pixel26',
  },
  description:
    'Pixel26 helps local appointment businesses get found, get booked and get past customers back: websites, SEO, Google and Meta ads, and follow-up that runs for you.',
  keywords: ['marketing for appointment businesses', 'med spa marketing', 'dental marketing', 'HVAC marketing', 'customer reactivation', 'web design', 'SEO', 'Google Ads', 'Meta Ads'],
  openGraph: {
    title: 'Pixel26 | Get found. Get booked. Get them back.',
    description: 'Websites, ads and follow-up for local appointment businesses.',
    type: 'website',
    siteName: 'Pixel26',
  },
  icons: {
    icon: '/web-assets/pixel26-icon-primary.svg',
  },
};

export const viewport = { themeColor: '#083344' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (GTM-W9NJM39F). Consent Mode: denied until the visitor accepts in CookieBanner. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var p26c = null; try { p26c = localStorage.getItem('p26_cookie_consent'); } catch (e) {}
var p26g = p26c === 'accepted' ? 'granted' : 'denied';
gtag('consent', 'default', { ad_storage: p26g, ad_user_data: p26g, ad_personalization: p26g, analytics_storage: p26g });
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-W9NJM39F');`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Hanken+Grotesk:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <noscript>
          {/* Ensure content is visible if JavaScript is disabled */}
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W9NJM39F"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
        <Analytics />
        <ScrollReveal />
        <UTMCapture />
        <CookieBanner />
      </body>
    </html>
  );
}
