'use client'
import { Card } from '@/components/ui/card'
import { BeforeAfterCarousel } from '@/components/before-after-carousel'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const transformationPairs = [
    {
        before: '524640093_754367181085759_6867774027280938733_n.jpg',
        after: '523867634_754367254419085_3658588387442348749_n.jpg',
        title: 'Garage Organization',
    },
    {
        before: '526306335_760308297158314_5436298981802172921_n.jpg',
        after: '526615230_760308300491647_6005858740168024553_n.jpg',
        title: 'Storage Solutions',
    },
    {
        before: '528304426_764181123437698_5038865840808121318_n.jpg',
        after: '527333988_764181206771023_8704933156095187599_n.jpg',
        title: 'Closet Makeover',
    },
    {
        before: '529746875_769506746238469_4389842997044211866_n.jpg',
        after: '529838229_769506239571853_4009841167659888980_n.jpg',
        title: 'Kitchen Transformation',
    },
    {
        before: '536143912_784223721433438_2862507043692686958_n.jpg',
        after: '536132361_784224254766718_2465929983751433903_n.jpg',
        title: 'Bedroom Organization',
    },
    {
        before: '539344423_804730076049469_99632196130603290_n.jpg',
        after: '540766027_804730072716136_5643501004955066624_n.jpg',
        title: 'Office Space',
    },
]

export default function Features() {
    const ref = useRef(null)
    const [isMobile, setIsMobile] = useState(false)
    
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768)
        }
        
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])
    
    const isInView = useInView(ref, { once: true, amount: isMobile ? 0.05 : 0.3 })

    return (
        <section ref={ref}>
            <div className="bg-muted/50 pt-8 pb-24">
                <div className="mx-auto w-full max-w-5xl px-6">
                    <motion.div 
                        className="text-center"
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    >
                        <h2 className="text-foreground text-5xl md:text-6xl font-semibold mb-8">The Magic...</h2>
                    </motion.div>

                    <motion.div 
                        className="border-foreground/10 relative border-b pb-12"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <BeforeAfterCarousel transformations={transformationPairs} />
                    </motion.div>

                    <motion.div 
                        className="mt-12 grid gap-8 md:grid-cols-2"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    >
                        <blockquote className="before:bg-primary relative max-w-xl pl-6 before:absolute before:inset-y-0 before:left-0 before:w-1 before:rounded-full">
                            <p className="text-foreground text-lg">"The Clutter Fairy transformed our entire home. I never thought our small space could be so organized and peaceful. Highly recommend!"</p>
                            <footer className="mt-4 flex items-center gap-2 flex-wrap">
                                <cite>Sarah M.</cite>
                                <span
                                    aria-hidden
                                    className="bg-foreground/15 size-1 rounded-full"></span>
                                <span className="text-muted-foreground">Cape Town</span>
                                <span className="text-yellow-500">★★★★★</span>
                            </footer>
                        </blockquote>
                        
                        <blockquote className="before:bg-primary relative max-w-xl pl-6 before:absolute before:inset-y-0 before:left-0 before:w-1 before:rounded-full">
                            <p className="text-foreground text-lg">"Amazing work! My kitchen went from chaos to completely functional. The team was professional and really understood my needs."</p>
                            <footer className="mt-4 flex items-center gap-2 flex-wrap">
                                <cite>Michael R.</cite>
                                <span
                                    aria-hidden
                                    className="bg-foreground/15 size-1 rounded-full"></span>
                                <span className="text-muted-foreground">Cape Town</span>
                                <span className="text-yellow-500">★★★★★</span>
                            </footer>
                        </blockquote>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
