"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroCarousel({ images }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (!images || images.length === 0) {
    return (
      <div className="h-[70vh] w-full bg-gray-700 flex items-center justify-center">
        <p>No images</p>
      </div>
    );
  }

  return (
    <div className="relative">
      
      {/* Embla Carousel Wrapper */}
      <div className="overflow-hidden w-full h-[70vh]" ref={emblaRef}>
        <div className="flex h-full">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative min-w-full h-[70vh]"
            >
              <Image
                src={img.image_url}
                alt={`Trek banner ${index}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Left Arrow */}
      <button
        onClick={scrollPrev}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 rounded-full"
      >
        <ChevronLeft className="text-white" size={28} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={scrollNext}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 rounded-full"
      >
        <ChevronRight className="text-white" size={28} />
      </button>
    </div>
  );
}
