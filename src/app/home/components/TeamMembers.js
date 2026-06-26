import React from 'react';
import Link from 'next/link';
import teamMembersData from '@/data/team-members';
import TeamMemberCard from '@/components/TeamMemberCard';
import SectionTitle from '@/components/SectionTitle';

const TeamMembers = () => {
  return (
    <div className="relative mx-auto max-w-screen-xl px-4">
      <SectionTitle
        heading="Expert Team Members"
        subheading="Experienced and Talented"
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {teamMembersData.slice(0, 5).map((member) => (
          <TeamMemberCard
            key={member.id}
            id={member.id}
            imageSrc={member.imageSrc}
            name={member.name}
            position={member.position}
          />
        ))}
      </div>
      <div className="link-text mt-8">
        <Link href="/our-team">View More</Link>
      </div>
    </div>
  );
};

export default TeamMembers;
