import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn GDPR Checker — Compliant Outreach in Seconds',
  description: 'Scan LinkedIn outreach sequences and contact lists to flag GDPR violations before sending, with actionable compliance suggestions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51feab17-8e32-4f65-941e-c46e544b9ce2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
