'use client';
import React, { useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const upcomingTours = [
  {
    title: 'Mangystau Desert Expedition',
    category: 'Adventure',
    featured: true,
    image: '/assets/journey/IMG_2972.webp',
  },
  {
    title: 'Silk Road Cities of Uzbekistan',
    category: 'Cultural',
    spots: '4 spots',
    location: 'Uzbekistan',
    dates: 'June 5–12, 2025',
    duration: '8 Days',
    image: '/assets/journey/IMG_0898.webp',
  },
  {
    title: 'Tian Shan High-Altitude Trek',
    category: 'Trekking',
    spots: '8 spots',
    location: 'Kyrgyzstan',
    dates: 'July 10–17, 2025',
    duration: '7 Days',
    image: '/assets/journey/pr2.webp',
  },
  {
    title: 'Astana & Almaty City Explorer',
    category: 'City Tour',
    spots: '6 spots',
    location: 'Kazakhstan',
    dates: 'Aug 1–5, 2025',
    duration: '5 Days',
    image: '/assets/journey/IMG_5398 2.webp',
  },
  {
    title: 'Pamir Highway Road Trip',
    category: 'Road Trip',
    spots: '3 spots',
    location: 'Tajikistan',
    dates: 'Sep 10–20, 2025',
    duration: '11 Days',
    image: '/assets/journey/IMG_6778 2.webp',
  },
];

export default function UpcomingAdventures() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollToBook = () => {
    const el = document.querySelector('#book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="upcoming" className="section-padding" ref={sectionRef}>
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div>
            <span className="text-xs font-bold text-accent tracking-[0.2em] uppercase">
              WHAT'S COMING
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground mt-2">
              Upcoming Adventures
            </h2>
          </div>
          <button
            onClick={scrollToBook}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-border/50 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-foreground w-fit"
          >
            Book Your Spot <Icon name="ArrowRightIcon" size={16} />
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto">

          {/* Card 1 - Featured (Left Column, Span 2 Rows) */}
          <div className="md:row-span-2 md:col-span-1 relative rounded-[2rem] overflow-hidden group min-h-[400px] md:min-h-0 bg-muted/20">
            <AppImage
              src={upcomingTours[0].image}
              alt={upcomingTours[0].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

            {/* Featured Badge */}
            <div className="absolute top-5 left-5 bg-accent/20 border border-accent/30 text-accent px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-md">
              <Icon name="StarIcon" variant="solid" size={12} className="text-accent" />
              Featured
            </div>

            {/* Content Bottom */}
            <div className="absolute bottom-6 left-6 pr-6">
              <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2 block">
                {upcomingTours[0].category}
              </span>
              <h3 className="text-foreground font-display text-3xl leading-snug">
                {upcomingTours[0].title}
              </h3>
            </div>
          </div>

          {/* Cards 2 to 5 (Middle and Right Columns) */}
          {upcomingTours.slice(1).map((tour, idx) => (
            <div key={idx} className="bg-card/40 border border-border/50 rounded-[2rem] overflow-hidden flex flex-col group hover:bg-card hover:border-accent/30 transition-all duration-300">
              {/* Image Half */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-muted/10 shrink-0">
                <AppImage
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Content Half */}
              <div className="px-5 py-6 flex flex-col justify-center flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent">
                    {tour.category}
                  </span>
                  <span className="text-xs font-medium text-accent">
                    {tour.spots}
                  </span>
                </div>

                <h3 className="font-display text-xl text-foreground mb-3">
                  {tour.title}
                </h3>

                <div className="flex items-center flex-wrap gap-y-2 gap-x-3 text-xs font-medium text-muted-foreground mt-2">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPinIcon" size={14} className="text-accent" />
                    {tour.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="CalendarIcon" size={14} className="text-accent" />
                    {tour.dates}
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="ClockIcon" size={14} className="text-accent" />
                    {tour.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
