'use client'

import * as React from "react"
import Image from "next/image"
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
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-4">
        <p className="text-xs text-primary md:hidden">(swipe →)</p>
      </div>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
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
                <div className="relative group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={`/before+after/${pair.before}`}
                      alt={`Before ${pair.title}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105 filter grayscale-[50%] brightness-75 contrast-75 saturate-50"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* After Image */}
                <div className="relative group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={`/before+after/${pair.after}`}
                      alt={`After ${pair.title}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 h-10 w-10 border-muted-foreground/20 bg-background/80 backdrop-blur-sm hover:bg-background" />
        <CarouselNext className="hidden md:flex -right-12 h-10 w-10 border-muted-foreground/20 bg-background/80 backdrop-blur-sm hover:bg-background" />
      </Carousel>
    </div>
  )
}