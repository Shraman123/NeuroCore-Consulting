import React, { useState, useEffect, useRef } from 'react';

const AnimatedStat: React.FC<{ finalValue: number; description: string }> = ({ finalValue, description }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 2000; // 2 seconds animation
    const frame = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const current = Math.min(Math.floor((progress / duration) * finalValue), finalValue);
      setCount(current);
      if (progress < duration) {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  }, [finalValue]);

  return (
    <div className="text-center p-8 border-2 border-neuro-green/30 hover:border-neuro-green/70 hover:shadow-xl hover:shadow-neuro-green/10 rounded-lg max-w-sm mx-auto md:mx-0 transition-all duration-300">
      <p className="text-6xl font-bold text-neuro-green mb-4">{count}%</p>
      <p className="text-lg text-gray-300">{description}</p>
    </div>
  );
};


const Impact: React.FC = () => {
  const impacts = [
    {
      stat: 32,
      description: 'Reduced operational costs for a logistics client using demand prediction models.',
    },
    {
      stat: 27,
      description: 'Increased customer retention with a custom-built recommendation system.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-neuro-navy">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
          <div className="w-24 h-1 bg-neuro-green mx-auto"></div>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-12">
          {impacts.map((impact, index) => (
            <AnimatedStat key={index} finalValue={impact.stat} description={impact.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;