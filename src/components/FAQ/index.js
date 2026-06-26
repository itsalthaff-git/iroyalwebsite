import React, { useState } from 'react';

const FAQ = ({ questions, answers }) => {
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  const handleClick = (index) => {
    setActiveQuestionIndex(index);
  };

  return (
    <section className="p-12">
      <h2 className="mb-8 text-3xl font-bold text-blue-dark">FAQs</h2>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="w-full md:w-1/3">
          {questions?.map((question, index) => (
            <div key={question} className="mb-2">
              <button
                className={`w-full p-3 text-left font-primaryBold text-blue-dark ${
                  activeQuestionIndex === index ? 'bg-gray' : ''
                } transition-colors duration-300`}
                onClick={() => handleClick(index)}
              >
                {question}
              </button>
              {/* only show on mobile */}
              {activeQuestionIndex === index && (
                <div className="mt-2 p-1 text-blue-hover opacity-100 transition-opacity duration-300 ease-in-out md:hidden">
                  {answers[index]}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="hidden w-full border-l border-gray-200 md:block md:w-2/3">
          {activeQuestionIndex !== null && (
            <div className="px-5 text-blue-hover opacity-100 transition-opacity duration-300 ease-in-out">
              {answers[activeQuestionIndex]}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
