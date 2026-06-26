import React from 'react';
import SectionTitle from '@/components/SectionTitle';
import teamMembers from '@/data/team-members.json';
import TeamMemberCard from './components/TeamMemberCard';

function TeamMember() {
  return (
    <main className="mb-10 flex flex-col items-center justify-center p-10">
      <SectionTitle subheading="EXPERIENCED AND TALENTED" heading="Expert Team Members" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member, index) => (
          <TeamMemberCard
            key={index}
            imageSrc={member.imageSrc}
            name={member.name}
            position={member.position}
            experience={member.experience}
            workArea={member.workArea}
          />
        ))}
      </div>
    </main>
  );
}

export default TeamMember;
