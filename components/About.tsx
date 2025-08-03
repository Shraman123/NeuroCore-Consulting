
import React from 'react';
import BrainCircuitIcon from './icons/BrainCircuitIcon';

const About: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-neuro-navy">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Who We Are
          </h2>
          <div className="w-24 h-1 bg-neuro-green mx-auto mb-8"></div>
          <div className="flex justify-center mb-8">
            <BrainCircuitIcon className="w-16 h-16 text-neuro-green" />
          </div>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            NeuroCore Consulting is a forward-thinking strategy firm Founded by Shraman Hazra, dedicated to helping startups and enterprises unlock their full potential using Artificial Intelligence. We bridge the gap between business goals and AI implementation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
