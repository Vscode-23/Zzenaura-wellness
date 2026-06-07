import { User, Star, Heart, Zap, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <section>
      {/* Main CTA Block */}
      <div className="bg-[#eaf4ec] rounded-[2rem] relative overflow-hidden flex flex-col sm:flex-row shadow-sm min-h-[300px]">
        {/* Left Content */}
        <div className="relative z-10 p-8 sm:p-12 sm:w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-[#1a384f] leading-tight mb-4">
            Ready to begin your <br/>Wellness Journey?
          </h2>
          <p className="text-[#3b434f] font-medium mb-8 max-w-md text-[15px]">
            Book your consultation today.
          </p>
          <Link to="/contact" className="bg-[#009b85] hover:bg-[#00826f] text-white px-8 py-3.5 rounded-full text-sm font-bold transition-colors w-fit shadow-md block text-center">
            Book Consultation
          </Link>
        </div>

        {/* Right Image */}
        <div className="w-full sm:w-1/2 min-h-[250px] sm:min-h-full relative">
          <img 
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80" 
            alt="Wellness Journey" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Feature Icons Below */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
        {[
          { label: 'Personalized Plans', icon: ClipboardList, color: 'text-[#f7a042]', bg: 'bg-orange-50', border: 'border-orange-100' },
          { label: 'Expert Guidance', icon: Star, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' },
          { label: 'Holistic Healing', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100' },
          { label: 'Lasting Wellness', icon: Zap, color: 'text-[#41c9a1]', bg: 'bg-teal-50', border: 'border-teal-100' }
        ].map((feat, i) => {
          const Icon = feat.icon;
          return (
            <div key={i} className="flex flex-col items-center text-center">
              <div className={`w-14 h-14 rounded-2xl ${feat.bg} flex items-center justify-center ${feat.color} mb-3 shadow-sm border ${feat.border}`}>
                 <Icon size={26} strokeWidth={2} />
              </div>
              <span className="text-sm font-bold text-gray-900">{feat.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
