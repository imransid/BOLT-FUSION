import React from 'react';

/**
 * The About section describes the company’s mission and vision.  It explains
 * the philosophy behind Bolt Fusion Software, emphasising security, innovation
 * and collaboration.  Feel free to adjust the wording to better reflect
 * your company culture.
 */
const About = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-8">
          About Us
        </h2>
        <div className="max-w-4xl mx-auto text-lg leading-relaxed text-gray-700 space-y-4">
          <p>
            <strong>Bolt Fusion Software</strong> is a team of passionate
            engineers, designers and product strategists committed to crafting
            modern digital experiences. Our mission is to fuse cutting‑edge
            technologies with human‑centred design, delivering robust software
            solutions that empower businesses and communities.
          </p>
          <p>
            We specialise in full‑stack development, microservices architecture,
            cloud deployment and real‑time data systems. Whether you need a
            mobile app, an e‑commerce platform or an enterprise‑grade backend,
            we have the expertise to build secure and scalable solutions.
          </p>
          <p>
            Driven by values of collaboration and continuous learning, our team
            operates across borders and time zones. We embrace remote work and
            asynchronous communication, enabling us to assemble the best talent
            regardless of location. Together, we turn complex problems into
            elegant solutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
