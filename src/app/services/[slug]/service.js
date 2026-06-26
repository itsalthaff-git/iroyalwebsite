'use client';
import { useState, useEffect } from 'react';
import HeroBanner from '@/components/HeroBanner';
import ProcedureSteps from '@/components/ProcedureSteps';
import Results from '@/components/Results';
import FAQ from '@/components/FAQ';
import Loader from '@/components/Loader';
import ServiceIntro from './components/ServiceIntro';
import Outcome from './components/Outcome';
import Doctors from './components/Doctors';

const Service = ({ slug }) => {
  const [serviceData, setServiceData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/data/services/${slug}.json`);
        if (!response.ok) throw new Error('Service data not found');
        const data = await response.json();
        setServiceData(data);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  if (isLoading) {
    return <Loader />;
  }

  if (error || !serviceData) {
    return <h1 className="m-20 text-center">Service Not Found</h1>;
  }

  const { banner, serviceIntro, outcomeData, doctors, resultsImages, faq } =
    serviceData;

  return (
    <>
      <HeroBanner
        title={banner.title}
        description={banner.description}
        imageUrl={banner.imageUrl}
      />
      <ServiceIntro section={serviceIntro} />
      <ProcedureSteps />
      <Outcome items={outcomeData.items} imageSrc={outcomeData.imageSrc} />
      <Doctors doctors={doctors} />
      <Results images={resultsImages} />
      <FAQ questions={faq.questions} answers={faq.answers} />
    </>
  );
};

export default Service;
