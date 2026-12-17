import './globals.css';
import Script from 'next/script';

const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID || 'xfoiggn8mm';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zentra-landing.vercel.app';
const title = 'Zentra MY · AI Sprint Install for software companies';
const description =
  'In 14 days we message your quiet WhatsApp demo enquiries in small waves, in your tone, answer replies within minutes, and book the warm ones into your calendar. You approve everything before it goes out.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  icons: { icon: '/assets/zentralogo.png' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Zentra MY',
    title,
    description,
    locale: 'en_MY',
    images: [{ url: '/assets/zentralogo.png', width: 512, height: 512, alt: 'Zentra MY' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/assets/zentralogo.png'],
  },
};

export const viewport = {
  themeColor: '#050406',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&display=swap"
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
