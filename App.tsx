import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Impact from './components/Impact';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-neuro-navy min-h-screen">
      <Header />
      <main>
        <div id="home" className="animate-fadeInUp" style={{ animationDelay: '100ms' }}>
          <Hero />
        </div>
        <div id="about" className="animate-fadeInUp" style={{ animationDelay: '200ms' }}>
          <About />
        </div>
        <div id="services" className="animate-fadeInUp" style={{ animationDelay: '300ms' }}>
          <Services />
        </div>
        <div id="impact" className="animate-fadeInUp" style={{ animationDelay: '400ms' }}>
          <Impact />
        </div>
        <div id="testimonials" className="animate-fadeInUp" style={{ animationDelay: '500ms' }}>
         <Testimonials />
        </div>
        <div id="contact" className="animate-fadeInUp" style={{ animationDelay: '600ms' }}>
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;