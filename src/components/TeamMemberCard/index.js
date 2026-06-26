import React from 'react';
import Image from 'next/image';

const TeamMemberCard = ({ id, imageSrc, name, position }) => {
  return (
    <div
      key={id}
      className="group relative flex flex-col items-center rounded-[5px] transition-transform hover:scale-105"
    >
      <div className="relative h-full w-full rounded-[30px] transition-colors group-hover:bg-blue-hover/20">
        <div className="flex flex-col items-center">
          <div className="m-4">
            <Image
              className="h-[282px] w-[224px] rounded-bl-none rounded-br-[44px] rounded-tl-[44px] rounded-tr-none object-cover transition-all delay-100 duration-300 ease-in-out group-hover:transform group-hover:rounded-[25px]"
              src={imageSrc}
              alt={`Team member ${id}`}
              width={224}
              height={282}
            />
          </div>
          <div className="mb-3 w-full py-2 text-center">
            <div className="font-primaryBold text-base tracking-wide text-blue-dark">
              {name}
            </div>
            <div className="text-sm font-normal tracking-wide text-blue-dark">
              {position}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMemberCard;
