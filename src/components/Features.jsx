import React, { useState, useEffect } from 'react';

function Features() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/features')
      .then(res => res.json())
      .then(data => setFeatures(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="py-20 bg-white flex justify-center gap-8">
      {features.map((feature, index) => (
        <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-lg w-60 text-center">
          <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Features;
