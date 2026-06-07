export default function WholePersonCare() {
  return (
    <div className="w-full bg-white/40 backdrop-blur-2xl rounded-[1.5rem] overflow-hidden flex flex-col md:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.04)] border border-white/50 relative">
      <div className="w-full md:w-[45%] relative min-h-[220px] md:min-h-[280px]">
        <img 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" 
          alt="Healthy food bowl" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Curvy divider */}
        <svg 
          className="hidden md:block absolute right-0 top-0 h-[101%] w-[60px] text-white/40 fill-current transform translate-x-[1px] translate-y-[-1px]" 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
        >
          <path d="M100 0 L100 100 L0 100 C30 80, 50 60, 40 40 C30 20, 60 5, 100 0 Z" />
        </svg>
      </div>

      <div className="w-full md:w-[55%] p-8 md:p-12 flex flex-col justify-center relative">
        <h2 className="text-[#2b2b42] text-[1.4rem] md:text-[1.8rem] font-bold mb-4 leading-tight">
          Whole-Person Care.<br />
          Real, Lasting Results.
        </h2>
        <p className="text-[#4a4a5e] font-medium text-[15px] md:text-[16px] leading-relaxed relative z-10">
          We treat the root cause,<br />
          not just the symptoms.
        </p>

        {/* Leaves at the bottom right */}
        <div className="absolute right-0 bottom-0 pointer-events-none w-24 h-32 md:w-32 md:h-40 overflow-hidden rounded-br-[1.5rem]">
          <svg viewBox="0 0 100 100" className="absolute bottom-0 right-0 w-full h-full transform translate-x-[20%] translate-y-[20%] opacity-80" aria-hidden="true">
            <path d="M40 100 Q 40 60 10 40 Q 60 40 80 80 Z" fill="#b0e0a8" />
            <path d="M80 100 Q 70 50 90 20 Q 110 50 100 90 Z" fill="#88c973" />
            <path d="M60 100 Q 50 50 30 10 Q 70 30 80 80 Z" fill="#90d280" />
          </svg>
        </div>
      </div>
    </div>
  );
}
