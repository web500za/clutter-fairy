'use client'
import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { HeroHeader } from '@/components/header'
import { Sparkle } from 'lucide-react'
import { motion } from 'framer-motion'
import { SparklesText } from '@/components/magicui/sparkles-text'

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main>
                <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 before:absolute before:inset-1 before:h-[calc(100%-8rem)] before:rounded-2xl before:bg-muted/50 sm:before:inset-2 md:before:rounded-[2rem] lg:before:h-[calc(100%-14rem)]">
                    <div className="py-20 md:py-36">
                        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
                            <div>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                    className="mx-auto mt-8 max-w-3xl flex flex-col items-center gap-4"
                                >
                                    <SparklesText 
                                        className="text-balance text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-primary"
                                        colors={{ first: "#9E7AFF", second: "#FE8BBB" }}
                                        sparklesCount={12}
                                    >
                                        The Clutter Fairy
                                    </SparklesText>
                                    <Image
                                        src="/logo/fairy-logo-transparent.png"
                                        alt="The Clutter Fairy Logo"
                                        width={160}
                                        height={120}
                                        className="w-32 h-24 sm:w-40 sm:h-32 md:w-48 md:h-36 object-contain dark:brightness-0 dark:invert"
                                    />
                                </motion.div>
                                <motion.p 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                                    className="text-muted-foreground mx-auto my-6 max-w-xl text-balance text-xl"
                                >
                                    From Mess to Magic.<br />Professional home organization service in Cape Town.
                                </motion.p>

                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                                    className="flex items-center justify-center gap-3"
                                >
                                    <Button
                                        asChild
                                        size="lg">
                                        <Link href="https://wa.me/27763794670">
                                            <span className="text-nowrap">Book Consultation</span>
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline">
                                        <Link href="/gallery">
                                            <span className="text-nowrap">View Gallery</span>
                                        </Link>
                                    </Button>
                                </motion.div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="relative z-10 mx-auto max-w-5xl px-6">
                                <motion.div 
                                    initial={{ opacity: 0, y: 60, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                                    className="mt-12 md:mt-16"
                                >
                                    <div className="bg-background rounded-xl relative mx-auto overflow-hidden border border-transparent shadow-lg shadow-black/10 ring-1 ring-black/10">
                                        <img
                                            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=500&fit=crop"
                                            alt="beautifully organized closet and storage space"
                                            width="2880"
                                            height="1842"
                                        />
                                    </div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 1.2, ease: "easeOut" }}
                                        className="text-center mt-6"
                                    >
                                        <p className="text-muted-foreground text-sm font-medium tracking-wider uppercase">
                                            Declutter | Organise | Simplify
                                        </p>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
