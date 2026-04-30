'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function AboutUs() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-padding" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-medium text-accent tracking-widest uppercase">
            Our Story
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2 mb-4">
            About <span className="text-gradient-gold">Ozge Tourism</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Who We Are */}
          <div
            className="glass-card rounded-2xl p-6 sm:p-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-24px)',
              transition:
                'opacity 0.8s cubic-bezier(0.25,1,0.5,1), transform 0.8s cubic-bezier(0.25,1,0.5,1)',
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Icon name="BuildingOfficeIcon" size={20} className="text-accent" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-foreground">Who We Are</h3>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                Ozge Tourism is a division of Ozge LTD, officially registered in 2025 at the Astana
                International Financial Centre (AIFC), Kazakhstan. We were founded with a clear
                mission: to help nature lovers and adventure seekers discover and experience the
                very best of Kazakhstan and Central Asia.
              </p>
              <p>
                From majestic landscapes and thrilling adventures to rich history and vibrant
                cultures, our goal is to provide premium, safe, and meaningful travel experiences,
                fully customized for individuals and solo travelers, families and friends, groups
                and student communities, organizations and teams, and international guests.
              </p>
            </div>
          </div>

          {/* What We Can Help You With */}
          <div
            className="glass-card rounded-2xl p-6 sm:p-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(24px)',
              transition:
                'opacity 0.8s cubic-bezier(0.25,1,0.5,1) 0.1s, transform 0.8s cubic-bezier(0.25,1,0.5,1) 0.1s',
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary/30 flex items-center justify-center">
                <Icon name="SparklesIcon" size={20} className="text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-foreground">
                What Can We Help You With?
              </h3>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                At Ozge Tourism, we organize exceptional and fully customized tours, trips,
                adventures, and retreats across Kazakhstan and Central Asia. Whether you are looking
                for a one-day trip, a weekend getaway, or a multi-day cultural or nature-focused
                journey—such as visiting ancient cities or exploring mountains, lakes, canyons, and
                national parks—we design every experience according to your interests.
              </p>
              <p>
                We also offer a wide range of exciting outdoor activities, including, but not
                limited to, horse riding, archery, target shooting, cycling, camping, hiking,
                paragliding, skiing, snowboarding, and winter snow adventures, depending on the
                season and location.
              </p>
              <p>
                In addition, we organize professional retreats and team-building programs, including
                corporate retreats, leadership and academic retreats, student and youth camps, and
                strategic off-site planning retreats for schools, universities, and organizations.
              </p>
            </div>
          </div>
        </div>

        {/* Where We Operate */}
        <div
          className="mt-10 glass-card-warm rounded-2xl p-6 sm:p-8 border border-accent/20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition:
              'opacity 0.8s cubic-bezier(0.25,1,0.5,1) 0.2s, transform 0.8s cubic-bezier(0.25,1,0.5,1) 0.2s',
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Icon name="GlobeAltIcon" size={20} className="text-accent" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-foreground">Where We Operate</h3>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
            We offer services across Central Asia, including:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              'Kazakhstan',
              'Uzbekistan',
              'Kyrgyzstan',
              'Tajikistan',
              'Turkmenistan',
              'Afghanistan',
              'Iran',
              'Beyond',
            ].map((country) => (
              <span
                key={country}
                className="glass-card px-3 py-1.5 rounded-full text-sm font-medium text-accent"
              >
                {country}
              </span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div
          className="mt-10 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s cubic-bezier(0.25,1,0.5,1) 0.3s',
          }}
        >
          <h4 className="font-display text-lg text-foreground mb-4">Contact Us</h4>
          <p className="text-sm text-muted-foreground mb-6">
            For bookings, inquiries, suggestions, or concerns, please contact us:
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="mailto:info@ozgetourism.com"
              className="glass-card px-5 py-3 rounded-lg text-sm font-medium text-foreground hover:border-accent/40 transition-all inline-flex items-center justify-center gap-2"
            >
              <Icon name="EnvelopeIcon" size={16} className="text-accent" />
              info@ozgetourism.com
            </a>
            <a
              href="https://wa.me/77757145327"
              className="glass-card px-5 py-3 rounded-lg text-sm font-medium text-foreground hover:border-accent/40 transition-all inline-flex items-center justify-center gap-2"
            >
              <Icon name="PhoneIcon" size={16} className="text-accent" />
              +7 775 714 53 27
            </a>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Follow us on social media: <span className="text-accent font-medium">@OzgeTourism</span>
          </p>
          <p className="text-base text-foreground mt-4 font-medium">
            See you soon on our adventures! :)
          </p>
        </div>
      </div>
    </section>
  );
}
