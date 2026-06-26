import React from 'react';
import AboutImage from './AboutImage';
import aboutData from '../data/about.json';

const WhoWeAre = () => {
  const firstThreeImages = aboutData.aboutImages.slice(0, 3);
  const lastThreeImages = aboutData.aboutImages.slice(-3);

  return (
    <section className="overflow-hidden bg-gray p-8">
      <div className="mb-8 flex flex-col items-center justify-between md:flex-row lg:flex-row">
        <div className="p-4 lg:w-1/2 text-center lg:text-left">
          <h2 className="mb-6 text-4xl font-bold text-blue-dark">Who we are</h2>
          <p className="text-base text-blue-hover">
            Royal Aesthetic is a multi-specialty polyclinic in Jumeirah excelled
            in Cosmetic, Hair transplants & Dentistry.
            <br />
            <br />
            Institute of Royal Aesthetic Polyclinic is located in Jumeiria,
            right in the heart of Dubai. We are a new institution with a vision
            to become an Aesthetic Abode to all in search of medical assistance
            for their cosmetology requirements. We facilitate a highly
            professional environment with a team of reputed and competent
            specialists in Dubai, to fulfill all your aesthetic needs.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:w-1/2 lg:flex-row">
          {firstThreeImages.map((data, index) => (
            <AboutImage key={index} src={data.imageUrl} />
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-col items-center justify-between lg:flex-row">
        <div className="lg:w-1/2">
          <div className="flex flex-col-reverse gap-3 lg:flex-row-reverse">
            {lastThreeImages.map((data, index) => (
              <AboutImage key={index} src={data.imageUrl} />
            ))}
          </div>
        </div>
        <div className="p-4 lg:w-1/2 text-center ">
          <p className="text-base text-blue-hover lg:text-right">
            We also provide Aesthetic Medical training, Botox and filler
            injectable training, and hair transplant courses, our courses are
            curated to groom well-prepared and practiced doctors, and the
            curriculum & hands-on training modules are designed to give
            knowledge and practice in the most effective methods. They are
            conducted by senior specialists in their respective fields. For more
            details regarding our programs, contact information is available on
            the website for further inquiries.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
