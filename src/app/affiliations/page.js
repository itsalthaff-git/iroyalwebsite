import React from 'react';
import HeroBanner from '@/components/HeroBanner';
import AffiliationCard from './components/AffiliationCard';
import affiliationsData from './data/affiliations.json';

const Affliations = () => (
  <>
    <HeroBanner
      title="Affiliations"
      description="iRoyal Aesthetic is proud to be affiliated with a leading authority in aesthetics and wellness. This partnership allows us to offer cutting-edge treatments, expert care, and a commitment to excellence. With decades of combined experience, our team upholds the highest standards to ensure that our clients receive exceptional service and results. Experience the synergy of expertise and innovation at iRoyal Aesthetic, your trusted destination for beauty and well-being"
      imageUrl="assets/images/banners/affliations-banner.png"
    />
    <div className="container mx-auto my-12 p-4">
      <div className="space-y-12">
        {affiliationsData.map((affiliation, index) => (
          <AffiliationCard
            key={index}
            imageUrl={affiliation.imageUrl}
            title={affiliation.title}
            description={affiliation.description}
          />
        ))}
      </div>
    </div>
  </>
);
export default Affliations;
