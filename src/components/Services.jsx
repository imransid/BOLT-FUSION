import React from 'react';
import services from '../data/services.js';

/**
 * The Services section lists the key offerings of the company.  Each service
 * is displayed in a card with a title and brief description.  This data is
 * stored in src/data/services.js for maintainability.
 */
const Services = () => {
  return (
    <div className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-8">
          Our Services
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col"
            >
              <h3 className="text-xl font-semibold text-primary mb-2">
                {service.title}
              </h3>
              <p className="text-gray-700 flex-grow">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
