import React from 'react';
import Image from 'next/image';

const PackageIntro = ({ packageData }) => {
  const { packageIntro } = packageData;

  return (
    <section className="mb-14 text-blue-hover">
      <div className="grid grid-cols-1 lg:grid-cols-4 items-center">
        <div className="relative z-10 p-14 pl-20 lg:col-span-3">
          <h3 className="mb-6 font-primaryBold text-2xl text-blue-dark">
            {packageIntro.mainSection.title}
          </h3>
          {packageIntro.mainSection.description && (
            <p className="my-4">{packageIntro.mainSection.description}</p>
          )}
          {packageIntro.mainSection.list && (
            <ul className="list-inside list-disc space-y-2  text-blue-hover">
              {packageIntro.mainSection.list.map((item, index) => (
                <li key={index} className="mb-2">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={`relative flex justify-end lg:col-span-1`}>
          <div
            className={`absolute z-0 h-[93%] md:w-[120%] w-[85%] bg-blue-hover`}
          />
          <Image
            src={packageIntro.mainSection.imageSrc}
            alt="service-image"
            className="relative z-10 w-[280px] md:w-[450px]"
            width={450}
            height={300}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 items-center">
        <div className="order-2 md:ml-20 lg:order-1 lg:col-span-1">
          <div className="relative flex items-center justify-start">
            <div className="absolute bottom-20 left-0 z-0 h-[93%] md:w-full w-[90%] bg-blue-light lg:left-16" />
            <Image
              src={packageIntro.subSection.imageSrc}
              alt="service-image"
              className="relative z-10"
              width={300}
              height={100}
            />
          </div>
        </div>
        <div className="xs:order-1 lg:order-2 lg:col-span-3 pb-10">
          <div className="relative z-10 p-14 lg:py-0 md:pl-28">
            <h3 className="mb-6 font-primaryBold text-2xl text-blue-dark">
              {packageIntro.subSection.title}
            </h3>
            {packageIntro.subSection.description && (
              <p className="my-4">{packageIntro.subSection.description}</p>
            )}
            {packageIntro.subSection.list && (
              <ul className="list-inside list-disc space-y-2  text-blue-hover">
                {packageIntro.subSection.list.map((item, index) => (
                  <li key={index} className="mb-2">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PackageIntro;
