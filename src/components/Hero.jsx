import React from 'react';

function Hero() {
  return (
    <section className="bg-gray-100 py-20 text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to My Landing Page</h2>
      <p className="text-gray-700 mb-6">This is a React full-stack practice project.</p>
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-500 transition">
        Get Started
      </button>
    </section>
  );
}

export default Hero;
