import React from 'react';

/**
 * The footer displays at the bottom of the page and contains a short
 * copyright notice.  You can extend this component with social links or
 * additional information as needed.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-dark text-light py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-2">
          &copy; {currentYear} Bolt Fusion Software. All rights reserved.
        </p>
        <p className="text-sm text-gray-400">
          Made with React, Tailwind CSS and Three.js.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
