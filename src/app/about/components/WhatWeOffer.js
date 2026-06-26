import React from 'react';
import Link from 'next/link';
import SectionTitle from '@/components/SectionTitle';
import ServiceTile from './ServiceTile';
import aboutData from '../data/about.json';

const WhatWeOffer = () => {
  return (
    <section className="py-10 text-blue-hover">
      <SectionTitle
        heading="What we offer"
        subheading="From our best specialties"
      />
      <div className="container mx-auto text-center">
        <p className="mb-6 p-4 text-base">
          We are a specialty plastic surgery, hair transplant, aesthetic
          treatment and DHA approved aesthetic course provider. Our departments
          and some of the services are collaboration with international
          healthcare service providers and UAE hospitals.
          <br /> <br />
          Our goal is to provide unique service provider as per individual
          requirements and offer the most suitable solutions in the latest
          practice with innovating technology for the best outcome and make the
          procedures safe. Our healthcare professionals are experienced and
          expert on their domain with DHA license and practice as per DHA scope
          of services.
        </p>
      </div>
      <div className="mx-auto my-16 grid w-full grid-cols-1 gap-6 sm:w-1/2 sm:grid-cols-2 md:w-4/5 md:grid-cols-3 lg:w-1/2">
        {aboutData.serviceData.map((data, index) => (
          <ServiceTile
            key={index}
            imageSrc={data.imageUrl}
            title={data.title}
          />
        ))}
      </div>
      <div className="link-text mt-8">
        <Link href="/services">More Services &gt;</Link>
      </div>
    </section>
  );
};

export default WhatWeOffer;
