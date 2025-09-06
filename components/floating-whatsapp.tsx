'use client'

import { MessageCircle } from 'lucide-react'
import Link from 'next/link'

export function FloatingWhatsApp() {
  return (
    <Link
      href="https://wa.me/27763794670"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-background border border-border text-foreground shadow-md transition-all duration-300 hover:bg-muted hover:scale-105 lg:hidden"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
    </Link>
  )
}