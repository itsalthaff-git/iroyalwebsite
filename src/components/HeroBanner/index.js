import React from 'react';
import SocialIcons from '@/components/SocialIcons';

const HeroBanner = ({ imageUrl, title, description, isShowSocials }) => {
  return (
    <div
      className="bg-object-cover relative h-96 bg-center"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center p-4 text-center text-white">
        <h2 className="text-5xl font-bold text-blue-white">{title}</h2>
        <p className="mt-12 max-w-6xl text-blue-white">{description}</p>
        {isShowSocials && (
          <div className="mt-6">
            <SocialIcons isDark={false} />
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroBanner;
