'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Service {
  title: string;
  image: string;
}

const services: Service[] = [
  {
    title: 'Individual, Family & Group Tours',
    image: '/assets/services/Individual, Family & Private Group Tours.webp',
  },
  {
    title: 'Full-Day & Multi-Day Regional Tours',
    image: '/assets/services/Full-Day & Multi-Day Regional Tours_.webp',
  },
  {
    title: 'Adventure & Outdoor Activities',
    image: '/assets/services/Adventure & Outdoor Activities_.webp',
  },
  {
    title: 'Airport Pickup and Drop-off',
    image: '/assets/services/Airport Pickup and Drop-off_.png',
  },
  {
    title: 'Corporate, Embassy & International Organizations Packages',
    image: '/assets/services/Corporate, Embassy & International Organizations Packages  .png',
  },
  {
    title: 'University & School Programs',
    image: '/assets/services/University & Student Programs.webp',
  },
  {
    title: 'Customized City Tours',
    image: '/assets/services/Customized City Tours.png',
  },
  {
    title: '24/7 On-Demand Tourism Services',
    image: '/assets/services/247On-Demand Tourism Services_.png',
  },
  {
    title: 'Cultural & Traditional Experiences',
    image: '/assets/services/Cultural & Traditional Experiences_.webp',
  },
  {
    title: 'Content Creation & Media Support During Tours & Adventures',
    image: '/assets/services/Content Creation & Media Support.webp',
  },
  {
    title: 'Flight Bookings & Accommodation Reservations',
    image: '/assets/services/Flight Bookings & Accommodation Reservations.webp',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.service-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const displayedServices = showAll ? services : services.slice(0, 10);

  return (
    <section id="services" className="section-padding" ref={sectionRef}>
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 sm:mb-14 text-center">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground mt-2 leading-tight font-bold">
            Our Services
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 transition-all duration-500">
          {displayedServices.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {services.length > 10 && (
          <div className="mt-10 sm:mt-12 flex justify-center pb-4">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2.5 rounded-full border border-border bg-background/50 hover:bg-accent/10 hover:border-accent/40 text-sm font-semibold transition-all duration-300"
            >
              {showAll ? 'View Less' : 'See More Services'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <div
      className="service-card flex flex-col items-center gap-4 group"
      style={{
        opacity: 0,
        transform: 'translateY(20px)',
        transition:
          'opacity 0.6s cubic-bezier(0.25,1,0.5,1), transform 0.6s cubic-bezier(0.25,1,0.5,1)',
      }}
    >
      <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-sm group-hover:shadow-md transition-shadow duration-300 bg-muted/20">
        <AppImage
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw"
          unoptimized
        />
      </div>
      <h3 className="font-display text-sm sm:text-base text-foreground font-semibold text-center leading-snug px-2">
        {service.title}
      </h3>
    </div>
  );
}
