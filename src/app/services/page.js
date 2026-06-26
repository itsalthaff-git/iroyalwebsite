import React from 'react';
import ServiceTile from './components/ServiceTile';
import ServiceSection from './components/ServiceSection';
import services from './data/services.json';
import SectionTitle from '@/components/SectionTitle';

const Services = () => {
  return (
    <div className="mx-auto p-8">
      <SectionTitle heading={'Services'} />
      <p className="mb-16 text-center text-blue-hover">
        Our facial treatments are the cornerstone of achieving healthy, radiant
        skin. At iRoyal Aesthetic, we offer a range of customized facials
        designed to address your unique skin concerns. Whether you’re battling
        acne, seeking hydration, or combating signs of aging, our skilled
        estheticians will craft a facial experience tailored just for you. At
        iRoyal Aesthetic, we are dedicated to providing you with the most
        effective and advanced skincare treatments available. Contact us today
        to schedule a consultation and discover the perfect solution for your
        skincare needs.
      </p>
      <div className="flex justify-center">
        <div className="flex flex-wrap justify-center gap-10 sm:gap-12">
          {services.map((service) => (
            <ServiceTile key={service.id} service={service} />
          ))}
        </div>
      </div>
      <div className="mt-24 h-0.5 w-full bg-blue-hover/10"></div>
      <div className="grid">
        {services.map((service) => (
          <ServiceSection key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default Services;
