'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const slides = [
  {
    src: "https://images.unsplash.com/photo-1704229350117-13991e53153a",
    alt: 'Snow-capped Tian Shan mountains in Kazakhstan under vivid blue sky, dramatic alpine landscape',
    label: 'Tian Shan Mountains',
    country: 'Kazakhstan'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1095351c6-1776673802248.png",
    alt: 'Ancient Silk Road city of Samarkand with turquoise domed mosques glowing at dusk, warm amber light',
    label: 'Registan Square',
    country: 'Uzbekistan'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c01c7487-1767737114168.png",
    alt: 'Nomadic yurt camp on green Kyrgyz highland plateau with horses grazing, golden hour light',
    label: 'Song-Kul Lake Yurts',
    country: 'Kyrgyzstan'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_111a1e818-1773007858480.png",
    alt: 'Vast steppe landscape at golden sunset with lone horseman silhouette, Central Asian plains',
    label: 'Steppe Horseback Ride',
    country: 'Kazakhstan'
  },
  {
    src: "https://images.unsplash.com/photo-1666392809383-154f5a4903f6",
    alt: 'Ancient Zoroastrian fire temple in Tajikistan carved into golden sandstone cliffs at sunrise',
    label: 'Ancient Temples',
    country: 'Tajikistan'
  },
  {
    src: "https://images.unsplash.com/photo-1724492141446-504aa7806ff9",
    alt: 'Camel caravan crossing vast Turkmen desert dunes under blazing orange sunset sky',
    label: 'Desert Camel Trek',
    country: 'Turkmenistan'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1682882d7-1774121063133.png",
    alt: 'Traditional Kazakh eagle hunter with golden eagle perched on arm, snow mountain backdrop',
    label: 'Eagle Hunting Ceremony',
    country: 'Kazakhstan'
  },
  {
    src: "https://images.unsplash.com/photo-1508544064928-210eb3390d4d",
    alt: 'Charyn Canyon dramatic red rock formations in Kazakhstan glowing in warm sunset light',
    label: 'Charyn Canyon',
    country: 'Kazakhstan'
  },
  {
    src: "https://images.unsplash.com/photo-1565524334075-16129ab2a61c",
    alt: 'Bukhara old city alleyways with blue-tiled Persian architecture and lantern light at dusk',
    label: 'Old City Bukhara',
    country: 'Uzbekistan'
  },
  {
    src: "https://images.unsplash.com/photo-1495717852987-b8d00cd008a6",
    alt: 'Issyk-Kul lake shoreline in Kyrgyzstan with crystal blue water and snowy mountains, serene morning',
    label: 'Issyk-Kul Lake',
    country: 'Kyrgyzstan'
  }];


export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  const pauseAuto = () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  const resumeAuto = () => { intervalRef.current = setInterval(next, 5000); };

  useEffect(() => {
    if (thumbsRef.current) {
      const thumb = thumbsRef.current.children[current] as HTMLElement;
      if (thumb) {
        const container = thumbsRef.current;
        const containerLeft = container.scrollLeft;
        const containerWidth = container.offsetWidth;
        const thumbLeft = thumb.offsetLeft;
        const thumbWidth = thumb.offsetWidth;

        if (thumbLeft < containerLeft || thumbLeft + thumbWidth > containerLeft + containerWidth) {
          container.scrollTo({
            left: thumbLeft - containerWidth / 2 + thumbWidth / 2,
            behavior: 'smooth',
          });
        }
      }
    }
  }, [current]);

  return (
    <section
      className="relative py-12 sm:py-16 bg-card/30 overflow-hidden"
      onMouseEnter={pauseAuto}
      onMouseLeave={resumeAuto}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section label */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <span className="text-xs font-medium text-accent tracking-widest uppercase">Visual Journey</span>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground mt-1">Adventures Across Central Asia</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border flex items-center justify-center hover:border-accent/50 hover:bg-white/5 transition-all duration-200"
              aria-label="Previous slide">

              <Icon name="ChevronLeftIcon" size={18} className="text-foreground" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border flex items-center justify-center hover:border-accent/50 hover:bg-white/5 transition-all duration-200"
              aria-label="Next slide">

              <Icon name="ChevronRightIcon" size={18} className="text-foreground" />
            </button>
          </div>
        </div>

        {/* Main slide */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/7] sm:aspect-[16/6] mb-4 sm:mb-6">
          {slides.map((slide, i) =>
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>

              <AppImage
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 90vw" />

              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-8">
                <span className="text-xs font-medium text-accent tracking-widest uppercase">{slide.country}</span>
                <h3 className="font-display text-xl sm:text-3xl text-foreground mt-1">{slide.label}</h3>
              </div>
            </div>
          )}

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-20">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${(current + 1) / slides.length * 100}%` }} />

          </div>
        </div>

        {/* Thumbnails */}
        <div
          ref={thumbsRef}
          className="flex gap-2 sm:gap-3 overflow-x-auto pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

          {slides.map((slide, i) =>
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`shrink-0 relative rounded-xl overflow-hidden transition-all duration-300 ${i === current ?
                  'ring-2 ring-accent opacity-100 scale-105' : 'opacity-50 hover:opacity-75'}`
              }
              style={{ width: 80, height: 52 }}
              aria-label={`Go to slide ${i + 1}: ${slide.label}`}>

              <AppImage
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="80px" />

            </button>
          )}
        </div>
      </div>
    </section>);

}