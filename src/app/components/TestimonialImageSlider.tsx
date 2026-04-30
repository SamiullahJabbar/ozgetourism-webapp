'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
  {
    quote: 'Ozge Tourism made our Almaty trip unforgettable. The guide knew every hidden gem, and the pricing was the most honest I\'ve ever encountered. Truly 100% enjoyment.',
    name: 'Marcus Hoffmann',
    role: 'Traveler from Germany',
    country: 'Germany',
    avatar: "https://images.unsplash.com/photo-1698559591587-7d20dabe679b",
    rating: 5,
    rotation: '-rotate-2'
  },
  {
    quote: 'We organized a university field trip to Uzbekistan and Kazakhstan through Ozge. Everything was flawless — logistics, guides, cultural insights. Our students are still talking about it.',
    name: 'Dr. Fatima Al-Rashid',
    role: 'Professor, American University',
    country: 'United States',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1fdb51e8b-1763293710354.png",
    rating: 5,
    rotation: 'rotate-1'
  },
  {
    quote: 'As an embassy staff member, we needed reliable, professional tour services. Ozge exceeded every expectation. Available at all hours, multilingual, and incredibly knowledgeable.',
    name: 'James Okafor',
    role: 'Embassy Attaché',
    country: 'United Kingdom',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d0fe08ab-1765047302531.png",
    rating: 5,
    rotation: '-rotate-1'
  },
  {
    quote: 'The Charyn Canyon trek was breathtaking. Our guide shared stories about Kazakh nomadic history that made every step meaningful. The "pay as you enjoy" promise is real — I tested it!',
    name: 'Yuki Tanaka',
    role: 'Adventure Traveler',
    country: 'Japan',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_106b056f1-1776064734590.png",
    rating: 5,
    rotation: 'rotate-2'
  },
  {
    quote: 'Booked a last-minute airport transfer at 2 AM and they were there, smiling. That\'s when I knew Ozge Tourism was different. Became our go-to for all Central Asia travel.',
    name: 'Priya Venkataraman',
    role: 'Corporate Executive',
    country: 'India',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1fe616da8-1777043446660.png",
    rating: 5,
    rotation: '-rotate-3'
  },
  {
    quote: 'The Silk Road tour across Uzbekistan was the best two weeks of my life. Ozge\'s attention to cultural authenticity and comfort is unmatched. Already planning my return trip!',
    name: 'Carlos Mendoza',
    role: 'Travel Blogger',
    country: 'Mexico',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_13d29e7f6-1772394810218.png",
    rating: 5,
    rotation: 'rotate-1'
  }];


export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollAmount = 540;

  const next = useCallback(() => {
    setCurrent((p) => {
      const next = (p + 1) % testimonials.length;
      if (railRef.current) {
        railRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        if (next === 0) {
          setTimeout(() => {
            if (railRef.current) railRef.current.scrollLeft = 0;
          }, 500);
        }
      }
      return next;
    });
  }, []);

  const prev = useCallback(() => {
    setCurrent((p) => {
      const prev = (p - 1 + testimonials.length) % testimonials.length;
      if (railRef.current) {
        railRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(next, 6000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" className="section-padding" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-medium text-accent tracking-widest uppercase">Real Stories</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2">
              What Travelers Say
            </h2>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={prev}
              onMouseEnter={() => { if (intervalRef.current) clearInterval(intervalRef.current); }}
              onMouseLeave={() => { intervalRef.current = setInterval(next, 6000); }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border flex items-center justify-center hover:border-accent/50 hover:bg-white/5 transition-all duration-200"
              aria-label="Previous testimonial">

              <Icon name="ChevronLeftIcon" size={18} className="text-foreground" />
            </button>
            <button
              onClick={next}
              onMouseEnter={() => { if (intervalRef.current) clearInterval(intervalRef.current); }}
              onMouseLeave={() => { intervalRef.current = setInterval(next, 6000); }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border flex items-center justify-center hover:border-accent/50 hover:bg-white/5 transition-all duration-200"
              aria-label="Next testimonial">

              <Icon name="ChevronRightIcon" size={18} className="text-foreground" />
            </button>
          </div>
        </div>

        {/* Carousel rail */}
        <div className="relative overflow-hidden rounded-3xl">
          {/* Edge fades */}
          <div className="absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div
            ref={railRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 px-4 sm:px-6"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => { if (intervalRef.current) clearInterval(intervalRef.current); }}
            onMouseLeave={() => { intervalRef.current = setInterval(next, 6000); }}>

            {testimonials.map((t, i) =>
              <article
                key={i}
                className={`shrink-0 w-[85vw] sm:w-[420px] md:w-[480px] glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col gap-5 transition-all duration-500 hover:border-accent/20 ${t.rotation}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.6s cubic-bezier(0.25,1,0.5,1) ${i * 80}ms`
                }}>

                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, s) =>
                    <Icon key={s} name="StarIcon" size={14} className="text-accent" variant="solid" />
                  )}
                </div>

                {/* Quote */}
                <blockquote className="text-base sm:text-lg text-foreground leading-relaxed font-display tracking-tight flex-grow">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden shrink-0 border border-border">
                    <AppImage
                      src={t.avatar}
                      alt={`${t.name}, ${t.role}, smiling portrait`}
                      width={44}
                      height={44}
                      className="object-cover w-full h-full" />

                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <div className="ml-auto">
                    <span className="glass-card-warm px-2 py-1 rounded-full text-xs text-accent font-medium">
                      {t.country}
                    </span>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) =>
            <button
              key={i}
              onClick={() => {
                setCurrent(i);
                if (railRef.current) {
                  railRef.current.scrollLeft = i * scrollAmount;
                }
              }}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-1.5 bg-accent' : 'w-1.5 h-1.5 bg-border hover:bg-muted'}`
              }
              aria-label={`Go to testimonial ${i + 1}`} />

          )}
        </div>
      </div>
    </section>);

}