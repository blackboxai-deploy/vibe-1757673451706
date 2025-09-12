import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Hello World - Modern Next.js App',
  description: 'A beautiful Hello World page built with Next.js, shadcn/ui, and Tailwind CSS',
  keywords: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Hello World'],
  authors: [{ name: 'BLACKBOX AI' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {children}
        </div>
      </body>
    </html>
  )
}