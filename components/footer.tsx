'use client'

import { LogoIcon } from '@/components/logo'
import Link from 'next/link'

const links = [
    {
        group: 'Services',
        items: [
            {
                title: 'Packing & Unpacking',
                href: '/',
            },
            {
                title: 'Deceased Estates',
                href: '/',
            },
            {
                title: 'Declutter & Organizing',
                href: '/',
            },
            {
                title: 'Easy Filing Systems',
                href: '/',
            },
            {
                title: 'Gallery',
                href: '/gallery',
            },
        ],
    },
    {
        group: 'Contact',
        items: [
            {
                title: 'WhatsApp',
                href: 'https://wa.me/27763794670',
            },
            {
                title: 'Phone',
                href: 'tel:0763794670',
            },
            {
                title: 'Email',
                href: 'mailto:theclutterfairyza@gmail.com',
            },
            {
                title: 'Book Consultation',
                href: 'https://wa.me/27763794670',
            },
        ],
    },
    {
        group: 'Areas',
        items: [
            {
                title: 'Cape Town',
                href: '/',
            },
            {
                title: 'Surrounding Areas',
                href: '/',
            },
        ],
    },
]

export default function FooterSection() {
    return (
        <footer className="border-b bg-white pt-20 dark:bg-transparent">
            <div className="mx-auto max-w-5xl px-6">
                <div className="grid gap-12 md:grid-cols-5">
                    <div className="md:col-span-2">
                        <Link
                            href="/"
                            aria-label="go home"
                            className="block size-fit">
                            <LogoIcon />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-3">
                        {links.map((link, index) => (
                            <div
                                key={index}
                                className="space-y-4 text-sm">
                                <span className="block font-medium">{link.group}</span>
                                {link.items.map((item, index) => (
                                    <Link
                                        key={index}
                                        href={item.href}
                                        className="text-muted-foreground hover:text-primary block duration-150">
                                        <span>{item.title}</span>
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t py-6">
                    <div className="text-muted-foreground order-last text-left text-sm md:order-first">
                        <div>© {new Date().getFullYear()} The Clutter Fairy. All rights reserved.</div>
                        <div className="mt-1">
                            powered by{' '}
                            <Link 
                                href="https://web500za.dev" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="transition-colors"
                                style={{ color: '#405c44' }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                            >
                                web500za.dev
                            </Link>
                        </div>
                    </div>
                    <div className="order-first flex flex-wrap justify-center gap-6 text-sm md:order-last">
                        <Link
                            href="https://www.facebook.com/theclutterfairycpt"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                            className="text-muted-foreground hover:text-primary block">
                            <svg
                                className="size-6"
                                xmlns="http://www.w3.org/2000/svg"
                                width="1em"
                                height="1em"
                                viewBox="0 0 24 24">
                                <path
                                    fill="currentColor"
                                    d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"></path>
                            </svg>
                        </Link>
                        <Link
                            href="https://www.tiktok.com/@the.clutter.fairy"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok"
                            className="text-muted-foreground hover:text-primary block">
                            <svg
                                className="size-6"
                                xmlns="http://www.w3.org/2000/svg"
                                width="1em"
                                height="1em"
                                viewBox="0 0 24 24">
                                <path
                                    fill="currentColor"
                                    d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48"></path>
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
