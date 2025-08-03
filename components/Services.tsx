import React from 'react';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import CogIcon from './icons/CogIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import RocketIcon from './icons/RocketIcon';
import UsersIcon from './icons/UsersIcon';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const servicesList: Service[] = [
  {
    icon: <BrainCircuitIcon className="w-10 h-10 mb-4 text-neuro-green group-hover:scale-110 transition-transform duration-300" />,
    title: 'AI Strategy Roadmaps',
    description: 'Developing clear, actionable plans to integrate AI with your business objectives.',
  },
  {
    icon: <CogIcon className="w-10 h-10 mb-4 text-neuro-green group-hover:scale-110 transition-transform duration-300" />,
    title: 'Automation & Workflow Optimization',
    description: 'Streamlining operations and boosting efficiency with intelligent automation.',
  },
  {
    icon: <ChartBarIcon className="w-10 h-10 mb-4 text-neuro-green group-hover:scale-110 transition-transform duration-300" />,
    title: 'Predictive Analytics & Data Insights',
    description: 'Uncovering hidden patterns in your data to make smarter, forward-looking decisions.',
  },
  {
    icon: <RocketIcon className="w-10 h-10 mb-4 text-neuro-green group-hover:scale-110 transition-transform duration-300" />,
    title: 'AI Model Deployment & Evaluation',
    description: 'Bringing AI models to life and ensuring they deliver measurable performance.',
  },
  {
    icon: <UsersIcon className="w-10 h-10 mb-4 text-neuro-green group-hover:scale-110 transition-transform duration-300" />,
    title: 'Training & Implementation Support',
    description: 'Equipping your team with the knowledge and support to succeed with new AI tools.',
  },
];

const Services: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Offer</h2>
          <div className="w-24 h-1 bg-neuro-green mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="group bg-neuro-navy p-8 rounded-lg border border-gray-700/50 hover:border-neuro-green/70 hover:shadow-2xl hover:shadow-neuro-green/10 transform hover:-translate-y-2 transition-all duration-300"
            >
              {service.icon}
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;