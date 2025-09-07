'use client'

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

type TransformationPair = {
  before: string
  after: string
  title: string
}

interface BeforeAfterCarouselProps {
  transformations: TransformationPair[]
}

export function BeforeAfterCarousel({ transformations }: BeforeAfterCarouselProps) {
  const [isMobile, setIsMobile] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [api, setApi] = useState<any>()
  const [current, setCurrent] = useState(0)
  
  useEffect(() => {
    setIsClient(true)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <div className="w-full max-w-6xl mx-auto">
      <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          className="w-full mb-6"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            align: "start",
            loop: true,
          }}
        >
        <CarouselContent>
          {transformations.map((pair, index) => (
            <CarouselItem key={index} className="basis-full">
              <div className="p-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Before Image */}
                  <Link href="/gallery" className="relative block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={`/before+after/${pair.before}`}
                        alt={`Before ${pair.title}`}
                        fill
                        className="object-cover filter grayscale-[50%] brightness-75 contrast-75 saturate-50"
                        sizes="50vw"
                      />
                    </div>
                  </Link>

                  {/* After Image */}
                  <Link href="/gallery" className="relative block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={`/before+after/${pair.after}`}
                        alt={`After ${pair.title}`}
                        fill
                        className="object-cover"
                        sizes="50vw"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 h-10 w-10 border-muted-foreground/20 bg-background/80 backdrop-blur-sm hover:bg-background" />
        <CarouselNext className="hidden md:flex -right-12 h-10 w-10 border-muted-foreground/20 bg-background/80 backdrop-blur-sm hover:bg-background" />
      </Carousel>
      
      {/* Custom Page Indicators */}
      <div className="flex justify-center items-center mt-4 gap-2">
        {transformations.map((_, index) => (
          <button
            key={index}
            className={`transition-all duration-300 rounded-full cursor-pointer hover:opacity-80 ${
              index === current
                ? 'w-3 h-3 bg-primary shadow-sm'
                : 'w-2 h-2 bg-gray-400 hover:bg-gray-500'
            }`}
            onClick={() => api?.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}