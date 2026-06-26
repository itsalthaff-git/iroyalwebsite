'use client';
import { useState, useEffect } from 'react';
import HeroBanner from './components/Hero-Baner'; 
import PackageIntro from './components/Package-Intro';
import FAQ from '@/components/FAQ';
import Loader from '@/components/Loader';
import Results from '@/components/Results';

const Package = ({ slug }) => {
  const [packageData, setPackageData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/data/packages/${slug}.json`);
        if (!response.ok) throw new Error('Service data not found');
        const data = await response.json();
        setPackageData(data);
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

  if (error || !packageData) {
    return <h1 className="m-20 text-center">Package Not Found</h1>;
  }

  return (
    <>
      <HeroBanner packageData={packageData}/>
      <PackageIntro packageData={packageData} />
      <Results images={packageData.resultsImages} />
      <FAQ questions={packageData.faq.questions} answers={packageData.faq.answers} />
    </>
  );
};

export default Package;
