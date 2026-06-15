import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Skytel SMS - Excel Parser',
  description: 'Upload and parse Excel files for SMS data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
