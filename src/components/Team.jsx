import React from 'react';

/**
 * A simple team section showcasing key members of the company.
 * Update the names, roles and bios to reflect the actual team behind
 * Bolt Fusion Software.
 */
const teamMembers = [
  {
    name: 'Imran Khan Rafa',
    role: 'Founder & Lead Engineer',
    bio: 'Full‑stack engineer specialising in React, React Native, Next.js and microservices. Passionate about building scalable architectures and mentoring teams.',
  },
  {
    name: 'Fatema Rahman',
    role: 'Product Designer',
    bio: 'UX/UI designer with a knack for transforming complex requirements into intuitive interfaces. Expert in Tailwind CSS and mobile design systems.',
  },
  {
    name: 'Mohammad Saad',
    role: 'DevOps Engineer',
    bio: 'Cloud and DevOps specialist who automates deployments, optimises CI/CD pipelines and ensures the reliability of distributed systems.',
  },
];

const Team = () => {
  return (
    <div className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-8">
          Our Team
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
            >
              {/* Placeholder avatar */}
              <div className="w-24 h-24 bg-primary text-white flex items-center justify-center rounded-full text-3xl font-bold mb-4">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <h3 className="text-xl font-semibold text-primary">
                {member.name}
              </h3>
              <p className="text-sm italic text-gray-600 mb-2">{member.role}</p>
              <p className="text-gray-700">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
