import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: 'NeuralDental | Automatiza las Ventas de tu Consultorio Dental con IA',
  description: 'NeuralDental es el sistema integral de adquisición de pacientes para dentistas. Meta Ads con IA, bots de llamadas y mensajería automatizada. Agenda llena en piloto automático.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        type: 'image/x-icon',
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#06090f',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${_inter.variable} ${_spaceGrotesk.variable} font-sans antialiased`}>
        <Script
          id="cal-com-embed"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
              Cal("init", "neuraldental-meeting", {origin:"https://app.cal.com"});
              Cal.ns["neuraldental-meeting"]("floatingButton", {"calLink":"manuel-vargas-lganje/neuraldental-meeting","config":{"layout":"month_view","useSlotsViewOnSmallScreen":"true"},"buttonText":"Agenda tu cita"});
              Cal.ns["neuraldental-meeting"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
            `,
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
