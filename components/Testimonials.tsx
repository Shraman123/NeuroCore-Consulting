import React from 'react';

const testimonials = [
  {
    quote: "Working with NeuroCore was a game-changer. Their AI strategy not only streamlined our operations but also uncovered new revenue streams we hadn't considered.",
    author: "Jane Doe, CEO",
    company: "Innovate Inc."
  },
  {
    quote: "The team's expertise in predictive analytics is unmatched. They delivered actionable insights that gave us a significant competitive edge.",
    author: "John Smith, Head of Marketing",
    company: "DataDriven Corp."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Clients Say</h2>
          <div className="w-24 h-1 bg-neuro-green mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="relative bg-neuro-navy p-8 rounded-lg border border-gray-700/50 flex flex-col overflow-hidden">
              <svg width="80" height="80" viewBox="0 0 24 24" className="absolute -top-4 -left-2 text-gray-700/50 opacity-50 fill-current">
                <path d="M9.983 3v7.391c0 2.908-2.355 5.264-5.263 5.264s-5.264-2.356-5.264-5.264V3h10.527zm14.017 0v7.391c0 2.908-2.355 5.264-5.264 5.264s-5.263-2.356-5.263-5.264V3h10.527z"/>
              </svg>
              <p className="text-gray-300 italic mb-6 flex-grow z-10">"{testimonial.quote}"</p>
              <div className="z-10">
                <p className="font-bold text-neuro-green">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;