import { MessageCircle } from 'lucide-react';

export default function HealthPriority() {
  return (
    <div className="relative mt-8 mb-8 rounded-[1.5rem] overflow-hidden shadow-xl border border-gray-200/50 w-full min-h-[250px] sm:min-h-[300px] flex items-center p-6 sm:p-10 lg:p-12">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{ 
          backgroundImage: 'url(https://www.stockvault.net/data/2017/04/25/234689/preview16.jpg)', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
        }}
      ></div>
      
      {/* Subtle Dark Overlay for better contrast across the whole image */}
      <div className="absolute inset-0 z-0 bg-black/10"></div>
      
      {/* Frosted Glass Card - Positioned to the left/center */}
      <div className="relative z-10 bg-white/20 backdrop-blur-[12px] border border-white/40 shadow-[0_8px_32px_rgb(0,0,0,0.15)] rounded-[1.25rem] py-8 px-6 sm:px-10 w-full max-w-xl flex flex-col items-start text-left transition-transform hover:translate-y-[-2px] duration-300">
        <div className="flex items-center gap-3 mb-4 w-full">
          <div className="h-px bg-white/50 flex-1 max-w-[40px]"></div>
          <span className="text-white uppercase drop-shadow-sm" style={{ fontFamily: 'system-ui', fontWeight: 'bold', fontSize: '14px' }}>A COMPLETE SUPPORTIVE CARE UNIT</span>
        </div>
        <h2 className="text-2xl sm:text-[1.85rem] font-bold mb-3 drop-shadow-sm text-white leading-tight tracking-tight">
          Your Health. Our Priority.
        </h2>
        <p className="text-white/95 font-medium drop-shadow-sm mb-6 text-[15px] sm:text-base">
          Let's build a healthier, happier you.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-start">
          <button className="bg-[#00a88e] hover:bg-[#00937b] text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-sm tracking-wide">
            Book Consultation
          </button>
          <button className="bg-white/40 backdrop-blur-md hover:bg-white/50 text-[#12043a] px-6 py-3 rounded-full text-sm transition-colors flex items-center gap-2 border-2 border-[#12043a] shadow-sm">
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-[#12043a]" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.027 6.988 2.895a9.825 9.825 0 012.893 6.994c-.002 5.45-4.437 9.888-9.885 9.888m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span className="font-medium">Chat on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
