'use client';
import { cloneElement, useState } from 'react';
import { twMerge } from 'tailwind-merge';

const ComponentStack = ({ className, style = {}, children }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className={twMerge('flex w-full flex-row', className)} style={style}>
      {children.map((child, index) => (
        <div
          key={index}
          className={twMerge(
            index === 0 && hoveredIndex === null
              ? 'flex-[5_0_0%] md:flex-[3_0_0%]'
              : 'flex-1',
            'transition-flex w-2/12 overflow-hidden duration-1000 hover:flex-[5_0_0%] md:hover:flex-[3_0_0%]',
            index === 0 && hoveredIndex === null
              ? 'grayscale-0'
              : 'grayscale hover:grayscale-0',
          )}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {cloneElement(child, {
            className: twMerge(
              child.props.className,
              'w-full h-full object-cover',
            ),
          })}
        </div>
      ))}
    </div>
  );
};

export default ComponentStack;
