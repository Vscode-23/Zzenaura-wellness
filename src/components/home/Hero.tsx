import { FlaskConical, HeartHandshake, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 perspective-1000">
        <img 
          src="https://cache.magazine-avantages.fr/data/photo/w1000_ci/5b/yoga-debut-sport-forme.jpg" 
          alt="Yoga" 
          className="w-full h-full object-cover object-center transform-gpu scale-105 hover:scale-110 hover:rotate-1 transition-all duration-[20000ms] ease-out drop-shadow-2xl brightness-110 contrast-125 [image-rendering:high-quality]"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
        {/* Subtle gradient overlay to ensure text readability without hiding the image */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16 transform-gpu perspective-1000">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px bg-gray-500/30 flex-1 max-w-[80px]"></div>
          <span className="text-gray-800 font-semibold tracking-[0.15em] text-[10px] uppercase">
            Holistic care. Real Transformation.
          </span>
          <div className="h-px bg-gray-500/30 flex-1 max-w-[80px]"></div>
        </div>
        
        <h1 className="text-[55px] font-semibold leading-[1.05] tracking-tight mb-6 text-gray-900 drop-shadow-sm">
          Healing <span className="text-[#004777]">Mind</span>, <span className="text-[#00B8A9]">Body</span> & <span className="text-[#FF6FB5]">Lifestyle</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-[#0f172a] mb-2 max-w-2xl mx-auto font-semibold leading-relaxed drop-shadow-md">
          Integrated Wellness Through Yoga, Nutrition & Emotional Care
        </p>
        
        <p className="text-sm sm:text-base text-[#1e293b] mb-10 max-w-2xl mx-auto font-bold leading-relaxed drop-shadow-md">
          Supporting you in every step of your wellness journey
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact" className="bg-[#00a88e] hover:bg-[#00937b] text-white px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300 shadow-md">
            Book Consultation
          </Link>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="h-[51.2358px] w-[197.139px] bg-white/20 backdrop-blur-xl border-[3.909091px] border-[#e2169d] text-gray-900 hover:bg-white/30 px-4 py-3.5 rounded-[30.0504px] text-sm font-semibold transition-all duration-300 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] flex items-center justify-center gap-2">
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px] fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.027 6.988 2.895a9.825 9.825 0 012.893 6.994c-.002 5.45-4.437 9.888-9.885 9.888m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
        
        {/* Features Row */}
        <div className="mt-12 md:mt-16 flex flex-row items-center justify-center gap-1 sm:gap-6 md:gap-16 px-1 max-w-full overflow-x-hidden">
          <div className="group flex flex-row items-center gap-1 sm:gap-3 text-left w-1/3 sm:w-auto hover:-translate-y-2 transition-all duration-300 cursor-default">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#E5F6F4]/50 backdrop-blur-md border border-white/50 text-[#00A88E] flex flex-shrink-0 items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
              <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <div className="font-bold text-[#143247] leading-tight text-[10px] sm:text-sm md:text-base">Evidence-Based</div>
              <div className="font-bold text-[#143247] leading-tight text-[10px] sm:text-sm md:text-base">Approach</div>
            </div>
          </div>
          
          <div className="group flex flex-row items-center gap-1 sm:gap-3 text-left w-1/3 sm:w-auto hover:-translate-y-2 transition-all duration-300 cursor-default">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#FFF0F7]/50 backdrop-blur-md border border-white/50 text-[#FF6FB5] flex flex-shrink-0 items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
              <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <div className="font-bold text-[#143247] leading-tight text-[10px] sm:text-sm md:text-base">Personalized</div>
              <div className="font-bold text-[#143247] leading-tight text-[10px] sm:text-sm md:text-base">Care</div>
            </div>
          </div>
          
          <div className="group flex flex-row items-center gap-1 sm:gap-3 text-left w-1/3 sm:w-auto hover:-translate-y-2 transition-all duration-300 cursor-default">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#F3EEFA]/50 backdrop-blur-md border border-white/50 text-[#7A4CC7] flex flex-shrink-0 items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <div className="font-bold text-[#143247] leading-tight text-[10px] sm:text-sm md:text-base">Compassionate</div>
              <div className="font-bold text-[#143247] leading-tight text-[10px] sm:text-sm md:text-base">Support</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
