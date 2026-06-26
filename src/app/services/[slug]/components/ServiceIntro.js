import React from 'react';
import ServiceContent from './ServiceContent';
import ServiceImage from './ServiceImage';

const ServiceIntro = ({ section }) => {
  return (
    <section className="text-blue-hover">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <ServiceContent
          title={section?.mainSection?.title}
          description={section?.mainSection?.description}
          list={section?.mainSection?.list}
        />
        <ServiceImage
          src={section?.mainSection?.imageSrc}
          width={500}
          height={100}
          bgColor="bg-blue-hover"
          alignEnd
        />
      </div>
      <div className="grid grid-cols-1 xs:mt-0 md:-mt-[11rem] md:grid-cols-2 lg:-mt-[8rem] xl:-mt-[11rem]">
        <div className="xs:order-1 md:order-2 md:mt-16">
          <ServiceContent
            title={section?.subSection?.title}
            description={section?.subSection?.description}
          />
        </div>
        <div className="flex flex-col justify-end xs:order-2 md:order-1">
          <ServiceImage
            src={section?.subSection?.imageSrc}
            width={420}
            height={100}
            bgColor="bg-blue-light"
            alignEnd={false}
          />
        </div>
      </div>
    </section>
  );
};

export default ServiceIntro;
