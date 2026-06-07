import React from 'react';

export default function Services() {
  const services = [
    { 
      title: "Yoga & Movement", 
      desc: "Strengthen your physical body, improve flexibility, and foster mind-body connection through expertly guided classes for all experience levels.",
      icon: "🧘‍♀️"
    },
    { 
      title: "Clinical Nutrition", 
      desc: "Receive evidence-based, personalized nutritional guidance to optimize energy, resolve deficiencies, and restore your body's natural balance.",
      icon: "🥗"
    },
    { 
      title: "Psychological Care", 
      desc: "Cultivate inner peace and mental resilience with our licensed therapists through cognitive behavioral support and mindfulness coaching.",
      icon: "🧠"
    }
  ];

  return (
    <div className="bg-[#fefbf8] pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1b3a4f] mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive care tailored to your unique biological and emotional needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-[#1b3a4f] mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
              <button className="text-[#009b85] font-semibold flex items-center hover:text-[#1b3a4f] transition-colors">
                Learn more <span className="ml-2">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
