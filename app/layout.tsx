import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import SmoothScrolling from '@/components/smooth-scrolling'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Clutter Fairy - From Mess to Magic',
  description: 'Professional home organization services in Cape Town. Transform your living spaces with our comprehensive decluttering and storage solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrolling />
          {children}
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  )
}