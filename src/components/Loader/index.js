import React from 'react';

const Loader = () => {
  return (
    <div className="my-16 flex items-center justify-center">
      <div className="h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-hover"></div>
    </div>
  );
};

export default Loader;
