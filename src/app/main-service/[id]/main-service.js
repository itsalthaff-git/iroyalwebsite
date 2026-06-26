'use client';
import * as React from 'react';
import ServiceContent from './components/ServiceContent';
import serviceData from '@/app/services/data/services.json';
import ServiceHero from './components/ServiceHero';
import SubServices from './components/SubServices';

const MainServicePage = ({ id }) => {
  const service = serviceData.find((service) => service.id === id);

  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <div>
      <ServiceHero
        title={service.title}
        image={`/${service.image}`}
        subTitle={service.subTitle}
      />
      <ServiceContent
        mainImage={service.mainImage}
        description={service.description}
      />
      <SubServices treatments={service.treatments} />
    </div>
  );
};

export default MainServicePage;
