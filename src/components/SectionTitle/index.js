import React from 'react';

const SectionTitle = ({ heading, subheading }) => {
  return (
    <div className="mb-8 flex flex-col items-center">
      <div className="mb-2 text-center text-lg font-normal uppercase tracking-wide text-blue-hover">
        {subheading}
      </div>
      <div className="text-center text-5xl font-semibold tracking-widest text-blue-dark">
        {heading}
      </div>
    </div>
  );
};

export default SectionTitle;
