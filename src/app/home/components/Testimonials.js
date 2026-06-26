import React from 'react';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import SectionTitle from '@/components/SectionTitle';

const Testimonials = () => {
  return (
    <div className="relative my-20 flex flex-col items-center">
      <SectionTitle heading="Client’s Testimonials" subheading="GOOGLE REVIEWS" />
      <div className="flex w-full items-center justify-center">
        <TestimonialsCarousel />
      </div>
    </div>
  );
};

export default Testimonials;
