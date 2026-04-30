'use client';
import React, { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const testimonialImages = [
    { src: '/assets/Testimonials/t1.webp', alt: 'Testimonial 1' },
    { src: '/assets/Testimonials/T3.webp', alt: 'Testimonial 3' },
    { src: '/assets/Testimonials/t4.webp', alt: 'Testimonial 4' },
    { src: '/assets/Testimonials/t5.webp', alt: 'Testimonial 5' },
    { src: '/assets/Testimonials/t6.webp', alt: 'Testimonial 6' },
    { src: '/assets/Testimonials/t7.webp', alt: 'Testimonial 7' },
];

export default function TestimonialImages() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev === testimonialImages.length - 1 ? 0 : prev + 1));
    }, []);

    const prev = useCallback(() => {
        setCurrent((prev) => (prev === 0 ? testimonialImages.length - 1 : prev - 1));
    }, []);

    useEffect(() => {
        const interval = setInterval(next, 6000);
        return () => clearInterval(interval);
    }, [next]);

    const goTo = (index: number) => setCurrent(index);

    return (
        <section className="py-12 sm:py-16 bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">

                <div className="text-center mb-8">
                    <h2 className="font-display text-4xl sm:text-5xl text-foreground font-semibold tracking-tight">
                        Testimonials
                    </h2>
                </div>

                {/* Carousel Container */}
                <div className="relative w-full max-w-[700px] mx-auto rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-[4/4.5] bg-black/5">

                    {/* Slides */}
                    <div
                        className="flex transition-transform duration-700 ease-in-out h-full"
                        style={{ transform: `translateX(-${current * 100}%)` }}>
                        {testimonialImages.map((slide, i) => (
                            <div key={i} className="min-w-full h-full relative shrink-0 flex items-center justify-center">
                                <AppImage
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    priority={i === 0}
                                    className="object-contain"
                                    sizes="(max-width: 768px) 100vw, 700px"
                                    unoptimized
                                />
                            </div>
                        ))}
                    </div>

                    {/* Left Arrow */}
                    <button
                        onClick={prev}
                        className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-20 p-2 opacity-70 hover:opacity-100 transition-opacity drop-shadow-md"
                        aria-label="Previous testimonial">
                        <Icon name="ChevronLeftIcon" className="text-white w-10 h-10 sm:w-12 sm:h-12" />
                    </button>

                    {/* Right Arrow */}
                    <button
                        onClick={next}
                        className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-20 p-2 opacity-70 hover:opacity-100 transition-opacity drop-shadow-md"
                        aria-label="Next testimonial">
                        <Icon name="ChevronRightIcon" className="text-white w-10 h-10 sm:w-12 sm:h-12" />
                    </button>

                    {/* Number Indicators (Inside image at bottom center) */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                        {testimonialImages.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => goTo(i)}
                                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-semibold transition-all duration-300 ${i === current
                                        ? 'bg-white text-black shadow-lg scale-110'
                                        : 'bg-black/50 text-white hover:bg-black/70 backdrop-blur-sm'
                                    }`}
                                aria-label={`Go to slide ${i + 1}`}>
                                {i + 1}
                            </button>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
