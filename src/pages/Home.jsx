import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import QuickActions from '../components/QuickActions';
import FeaturedMenu from '../components/FeaturedMenu';
import AboutSection from '../components/AboutSection';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full">
      <Hero />
      <QuickActions />
      <FeaturedMenu />
      <AboutSection />
      <Gallery />
      <Testimonials />
    </div>
  );
}
