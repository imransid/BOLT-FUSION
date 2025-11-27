import React from "react";

/**
 * The Contact section provides ways for visitors to get in touch with the
 * company.  It displays the location, phone and email as well as a simple
 * contact form placeholder.  You can connect the form to a backend of your
 * choice by handling the submission event.
 */
const Contact = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-dark mb-8">
          Get in Touch
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-primary mb-4">
              Contact Information
            </h3>
            <p className="text-gray-700 mb-2">
              <strong>Location:</strong> Dhaka, Bangladesh
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Phone:</strong> (+60) 01161344181
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Email:</strong>{" "}
              <a
                href="mailto:emailofimran1992@gmail.com"
                className="text-secondary hover:underline"
              >
                emailofimran1992@gmail.com
              </a>
            </p>
            <p className="text-gray-700">
              We are always open to new projects and collaborations. Send us an
              email or fill out the form and we’ll get back to you shortly.
            </p>
          </div>
          {/* Contact form */}
          <div>
            <h3 className="text-xl font-semibold text-primary mb-4">
              Send a Message
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // As there is no backend connected, we simply reset the form.
                e.target.reset();
                alert(
                  "Thank you for reaching out! We will get back to you soon."
                );
              }}
            >
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary/50"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary/50"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary/50"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/80 transition-colors"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
