import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-neuro-navy relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neuro-green rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-700 rounded-full filter blur-3xl animate-blob" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/2 right-1/3 w-80 h-80 bg-purple-700 rounded-full filter blur-3xl animate-blob" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="container mx-auto px-6 text-center z-10">
        <p className="text-neuro-green font-semibold tracking-widest mb-4">
          EMPOWERING BUSINESS WITH STRATEGIC AI
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
          AI Strategy for the <br /> Future of Business
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10">
          NeuroCore Consulting helps you unlock growth with tailored AI solutions.
        </p>
        <a
          href="#contact"
          className="bg-neuro-green text-neuro-navy font-bold py-4 px-10 rounded-full hover:bg-white transform hover:-translate-y-1 transition-all duration-300 ease-in-out inline-block animate-breathe"
        >
          Book a Free Consultation
        </a>
      </div>
    </section>
  );
};

export default Hero;