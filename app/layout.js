import './globals.css';
import Script from 'next/script';
import { siteUrl } from '@/lib/config';

const rawClarityId = (process.env.NEXT_PUBLIC_CLARITY_ID || 'xfoiggn8mm').trim();
const clarityId = /^[a-z0-9]+$/i.test(rawClarityId) ? rawClarityId : '';

const defaultTitle = 'WhatsApp Automation & AI Reply Malaysia · Zentra MY (RM997)';
const description =
  'Done-for-you WhatsApp automation and AI reply for Malaysian businesses. Keep your WhatsApp Business app, read EN/BM/中文 voice notes, and follow up quiet leads automatically. RM997.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: '%s · Zentra MY',
  },
  description,
  applicationName: 'Zentra MY',
  authors: [{ name: 'ZENTRA MY ENTERPRISE', url: siteUrl }],
  creator: 'ZENTRA MY ENTERPRISE',
  publisher: 'ZENTRA MY ENTERPRISE',
  category: 'Business Services',
  keywords: [
    'WhatsApp automation',
    'WhatsApp AI reply',
    'WhatsApp auto reply',
    'WhatsApp follow up',
    'WhatsApp CRM',
    'WhatsApp automation Malaysia',
    'WhatsApp AI reply Malaysia',
    'WhatsApp Business CRM Malaysia',
    'WhatsApp follow-up service Malaysia',
    'Zentra MY',
  ],
  alternates: {
    canonical: '/',
    languages: {
      'en-MY': '/',
      'x-default': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: { icon: '/assets/zentralogo.png' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Zentra MY',
    title: defaultTitle,
    description,
    locale: 'en_MY',
    images: [
      {
        url: '/assets/og-share.png',
        width: 1200,
        height: 630,
        alt: 'Zentra MY — WhatsApp Follow-Up Service Malaysia (RM997)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description,
    images: ['/assets/og-share.png'],
  },
};

export const viewport = {
  themeColor: '#070a12',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-MY">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs Full Reference" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
      {clarityId ? (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${clarityId}");`}
        </Script>
      ) : null}
    </html>
  );
}
