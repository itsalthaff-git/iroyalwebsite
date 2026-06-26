import React from 'react';

const StepCard = ({ step, title, description }) => {
  return (
    <div className="p-8 text-center md:text-left">
      <h2 className="mb-4 text-4xl font-bold text-blue-dark">{step}</h2>
      <h3 className="mb-4 text-xl font-semibold text-blue-dark">{title}</h3>
      <p className="text-blue-hover">{description}</p>
    </div>
  );
};

const ProcedureSteps = () => {
  return (
    <section className="bg-white px-8 py-16">
      <div className="grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-3 md:divide-x md:divide-y-0">
        <StepCard
          step="Step 01"
          title="Tests & Consulting"
          description="In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis."
        />
        <StepCard
          step="Step 02"
          title="Analyse & Confirm"
          description="In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis."
        />
        <StepCard
          step="Step 03"
          title="Treatment & Result"
          description="In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis."
        />
      </div>
    </section>
  );
};

export default ProcedureSteps;
