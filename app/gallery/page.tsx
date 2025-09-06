'use client'
import React from 'react'
import Image from 'next/image'
import { HeroHeader } from '@/components/header'
import { motion } from 'framer-motion'
import { SparklesText } from '@/components/magicui/sparkles-text'
import ContactSectionOne from '@/components/contact-section-one'

const transformationPairs = [
  {
    before: '524640093_754367181085759_6867774027280938733_n.jpg',
    after: '523867634_754367254419085_3658588387442348749_n.jpg',
  },
  {
    before: '526306335_760308297158314_5436298981802172921_n.jpg', 
    after: '526615230_760308300491647_6005858740168024553_n.jpg',
  },
  {
    before: '528304426_764181123437698_5038865840808121318_n.jpg',
    after: '527333988_764181206771023_8704933156095187599_n.jpg',
  },
  {
    before: '529746875_769506746238469_4389842997044211866_n.jpg',
    after: '529838229_769506239571853_4009841167659888980_n.jpg',
  },
  {
    before: '536143912_784223721433438_2862507043692686958_n.jpg',
    after: '536132361_784224254766718_2465929983751433903_n.jpg',
  },
  {
    before: '539344423_804730076049469_99632196130603290_n.jpg',
    after: '540766027_804730072716136_5643501004955066624_n.jpg',
  },
]

export default function Gallery() {
  return (
    <>
      <HeroHeader />
      <main className="pt-20">
        <section className="bg-gradient-to-b from-background to-muted/30 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                Before and After the <SparklesText 
                  className="text-primary inline text-4xl sm:text-5xl lg:text-6xl font-bold"
                  colors={{ first: "#9E7AFF", second: "#FE8BBB" }}
                  sparklesCount={8}
                >
                  Magic...
                </SparklesText>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-muted-foreground mx-auto mt-6 max-w-2xl text-balance text-xl"
              >
                Real before and after transformations from our Cape Town clients.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-16"
            >
              <div className="space-y-12">
                {transformationPairs.map((pair, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.6 + (index * 0.1),
                      ease: "easeOut" 
                    }}
                    className="space-y-4"
                  >
                    <div className="grid md:grid-cols-2 gap-4 rounded-2xl overflow-hidden shadow-lg">
                      <div className="relative overflow-hidden">
                        <Image
                          src={`/before+after/${pair.before}`}
                          alt="Before transformation"
                          width={600}
                          height={400}
                          className="h-full w-full object-cover filter grayscale-[30%] brightness-75 contrast-75"
                        />
                      </div>
                      <div className="relative overflow-hidden">
                        <Image
                          src={`/before+after/${pair.after}`}
                          alt="After transformation"
                          width={600}
                          height={400}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </section>
        <ContactSectionOne />
      </main>
    </>
  )
}