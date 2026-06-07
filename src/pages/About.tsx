import React from 'react';

export default function About() {
  return (
    <div className="bg-[#fefbf8] pt-24 pb-12 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1b3a4f] mb-6">About Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Welcome to zzenaura, a holistic wellness studio dedicated to nurturing your mind, body, and spirit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80" alt="Meditation and Wellness" className="rounded-2xl shadow-lg w-full h-[400px] object-cover" />
          </div>
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[#009b85] mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To empower individuals to achieve optimal health through a balanced integration of ancient wisdom and modern scientific practices. We strive to create a deeply supportive environment where true healing can begin.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-[#009b85] mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                A world where preventive, holistic care is the foundation of well-being, naturally fostering more mindful, resilient, and joyful communities.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-[#009b85] mb-4">Our Holistic Approach</h2>
              <p className="text-gray-700 leading-relaxed">
                We recognize that everything is connected. Rather than treating isolated symptoms, our approach addresses the complete person—mind, body, and spirit—combining therapeutic movement, precise nutritional science, and compassionate psychological care.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
