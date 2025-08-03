import React, { useState } from 'react';
import PhoneIcon from './icons/PhoneIcon';
import MailIcon from './icons/MailIcon';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the form data to a backend or email service
    setSubmitted(true);
    setFormData({ name: '', email: '', company: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000); // Reset message after 5 seconds
  };

  return (
    <section className="py-20 md:py-32 bg-neuro-navy">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let’s Talk AI</h2>
          <div className="w-24 h-1 bg-neuro-green mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold">Contact Details</h3>
            <p className="text-gray-400">
              Ready to transform your business? Reach out to us directly or use the form to schedule a free consultation.
            </p>
            <div className="flex items-center gap-4">
              <PhoneIcon className="w-6 h-6 text-neuro-green" />
              <div>
                <p className="font-bold">Phone:</p>
                <a href="tel:+918900406041" className="text-neuro-green hover:underline">+91 8900406041</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <MailIcon className="w-6 h-6 text-neuro-green" />
              <div>
                <p className="font-bold">Email:</p>
                <a href="mailto:hazrashraman875@gmail.com" className="text-neuro-green hover:underline">hazrashraman875@gmail.com</a>
              </div>
            </div>
          </div>
          <div>
            {submitted ? (
              <div className="bg-neuro-green/10 text-neuro-green border border-neuro-green p-4 rounded-lg text-center">
                <h3 className="font-bold">Thank you!</h3>
                <p>Your message has been sent. We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neuro-green focus:border-transparent transition"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neuro-green focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neuro-green focus:border-transparent transition"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  rows={5}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neuro-green focus:border-transparent transition"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-neuro-green text-neuro-navy font-bold py-3 px-8 rounded-full hover:bg-white hover:shadow-lg hover:shadow-neuro-green/20 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;