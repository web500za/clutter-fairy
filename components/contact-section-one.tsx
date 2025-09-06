'use client'

import { Phone, Mail, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export default function ContactSection() {
    return (
        <section className="bg-muted pt-15 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-40">
            <div className="mx-auto max-w-5xl px-4 lg:px-6">
                <div className="text-center">
                    <h1 className="text-4xl font-semibold lg:text-5xl">Ready to Transform Your Space?</h1>
                    <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-balance text-lg">Get in touch to book your consultation and start your organization journey.</p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {/* Phone Button */}
                    <Link
                        href="tel:0763794670"
                        className="group relative overflow-hidden rounded-2xl bg-primary p-8 text-center transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                    >
                        <div className="relative z-10">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                                <Phone className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Call Us</h3>
                            <p className="mt-2 text-lg text-white/90">076 379 4670</p>
                            <p className="mt-1 text-sm text-white/80">Direct line to The Clutter Fairy</p>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </Link>

                    {/* WhatsApp Button */}
                    <Link
                        href="https://wa.me/27763794670"
                        className="group relative overflow-hidden rounded-2xl p-8 text-center transition-all duration-300 hover:scale-105"
                        style={{backgroundColor: '#9CAF88', transition: 'all 0.3s ease'}}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#8A9C7A'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#9CAF88'}
                    >
                        <div className="relative z-10">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                                <MessageCircle className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">WhatsApp</h3>
                            <p className="mt-2 text-lg text-white/90">076 379 4670</p>
                            <p className="mt-1 text-sm text-white/80">Quick responses & easy booking</p>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </Link>

                    {/* Email Button */}
                    <Link
                        href="mailto:theclutterfairyza@gmail.com"
                        className="group relative overflow-hidden rounded-2xl bg-accent p-8 text-center transition-all duration-300 hover:bg-accent/90 hover:scale-105"
                    >
                        <div className="relative z-10">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                                <Mail className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Email Us</h3>
                            <p className="mt-2 text-lg text-white/90 break-all sm:break-normal">theclutterfairyza@gmail.com</p>
                            <p className="mt-1 text-sm text-white/80">Detailed inquiries & consultations</p>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
