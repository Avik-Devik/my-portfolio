import { Outfit } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'] })
const GTM_ID = 'GTM-5QZDNBRP'

export const metadata = {
  title: 'Avik Das',
  description: 'Portfolio Website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var localValue = localStorage.getItem('darkTheme');
                  var darkThemeParsed = localValue !== null && JSON.parse(localValue);
                  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  
                  // Default to light if not set (as requested)
                  if (localValue === null) {
                    document.documentElement.classList.remove('dark');
                  } else {
                     if (darkThemeParsed) {
                       document.documentElement.classList.add('dark');
                     } else {
                       document.documentElement.classList.remove('dark');
                     }
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${outfit.className} bg-zinc-50 text-gray-700 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300`}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}
