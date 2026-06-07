import React from 'react';

export default function Contact() {
  return (
    <div className="bg-[#fefbf8] pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1b3a4f] mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about our programs or therapies? Reach out to our wellness team, and we'll guide you.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-10 md:p-14 bg-[#1b3a4f] text-white">
            <h2 className="text-3xl font-bold mb-6">Studio Information</h2>
            <p className="text-gray-300 mb-12 leading-relaxed">
              We are located in the heart of the wellness district, offering a serene escape for your holistic health needs.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="text-[#00c9a7] text-2xl mr-4">📍</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Our Location</h4>
                  <p className="text-gray-300">123 Tranquil Lane, Suite 400<br/>San Francisco, CA 94107</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="text-[#00c9a7] text-2xl mr-4">✉️</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Email Us</h4>
                  <p className="text-gray-300">hello@zzenaura.com<br/>support@zzenaura.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="text-[#00c9a7] text-2xl mr-4">📞</div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Call Us</h4>
                  <p className="text-gray-300">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 md:p-14">
            <h3 className="text-2xl font-bold text-[#1b3a4f] mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#00c9a7] focus:border-transparent outline-none transition-colors" placeholder="Jane" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#00c9a7] focus:border-transparent outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#00c9a7] focus:border-transparent outline-none transition-colors" placeholder="jane@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                <textarea rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#00c9a7] focus:border-transparent outline-none resize-none transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              
              <button className="w-full bg-[#00c9a7] hover:bg-[#00b396] text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-[#00c9a7]/30 transition-all transform hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
