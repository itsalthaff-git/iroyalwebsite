import React from 'react';

const ServiceContent = ({ title, description, list }) => (
  <div className="relative z-10 mt-8 p-12">
    <h2 className="mb-6 font-primaryBold text-2xl text-blue-dark">{title}</h2>
    <p className="my-4 ">{description}</p>
    {list && (
      <ul className="list-inside list-disc space-y-2">
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    )}
  </div>
);

export default ServiceContent;
