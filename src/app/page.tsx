import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ImageCarousel1 from '@/app/components/ImageCarousel-1';
import ImageCarousel2 from '@/app/components/ImageCarousel-2';
import UpcomingAdventures from '@/app/components/UpcomingAdventures';
import AboutUs from '@/app/components/AboutUs';
import ServicesSection from '@/app/components/ServicesSection';
import WhyChooseUs from '@/app/components/WhyChooseUs';
import PricingSection from '@/app/components/PricingSection';
import TestimonialImages from '@/app/components/TestimonialImages';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import BookingForm from '@/app/components/BookingForm';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* Noise texture overlay */}
      <div className="fixed inset-0 noise-overlay pointer-events-none z-[1] opacity-60" />
      <Header />
      <HeroSection />
      <ImageCarousel1 />
      <ImageCarousel2 />
      <UpcomingAdventures />
      <ServicesSection />
      <WhyChooseUs />
      <PricingSection />
      <TestimonialImages />
      <TestimonialsSection />
      <AboutUs />
      <BookingForm />
      <Footer />
    </main>
  );
}
