import React from 'react';

export default function CoreServices() {
  const services = [
    {
      title: 'Yoga Therapy',
      description: (
        <>
          <span className="block">Therapeutic movement</span>
          <span className="block">to heal the body,</span>
          <span className="block">improve flexibility</span>
          <span className="block">and calm the mind.</span>
        </>
      ),
      color: 'text-[#009b85]',
      bgColor: 'bg-[#009b85]',
      icon: (
        <div className="w-[56px] h-[56px] flex items-center justify-center p-1">
          <img 
            src="https://thumbs.dreamstime.com/b/yoga-meditation-zen-pose-logo-silhouette-symbol-icon-yoga-meditation-zen-pose-logo-silhouette-symbol-icon-white-background-120150535.jpg" 
            alt="Yoga Pose"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
      ),
      btnColor: 'text-[#009b85]'
    },
    {
      title: 'Clinical Nutrition',
      description: (
        <>
          <span className="block">Personalized nutrition</span>
          <span className="block">plans for long-term</span>
          <span className="block">health, metabolism</span>
          <span className="block">and disease care.</span>
        </>
      ),
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500',
      icon: (
        <div className="w-[60px] h-[60px] flex items-center justify-center p-1">
          <img 
            src="https://vasundharahospital.com/wp-content/uploads/2025/04/nutiricina.png" 
            alt="Clinical Nutrition"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
      ),
      btnColor: 'text-yellow-500'
    },
    {
      title: 'Psychological Care',
      description: (
        <>
          <span className="block">Compassionate</span>
          <span className="block">counseling to support</span>
          <span className="block">mental and emotional</span>
          <span className="block">well-being.</span>
        </>
      ),
      color: 'text-[#ff4281]',
      bgColor: 'bg-[#ff4281]',
      icon: (
        <div className="w-[64px] h-[64px] flex items-center justify-center p-1">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/12969/12969130.png" 
            alt="Psychological Care"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
      ),
      btnColor: 'text-[#ff4281]'
    }
  ];

  const lotusPaths = (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" className="shrink-0 mx-2">
      <path d="M20 30s-6-4-6-10c0-4.5 3-7 6-10 3 3 6 5.5 6 10 0 6-6 10-6 10z" fill="#f096ae"/>
      <path d="M16 28s-8-2-8-8c0-3 2-6 5-6 3 0 5 4 5 4s-3 6-2 10z" fill="#f2c4d9"/>
      <path d="M24 28s8-2 8-8c0-3-2-6-5-6-3 0-5 4-5 4s3 6 2 10z" fill="#c3daeb"/>
    </svg>
  );

  return (
    <section>
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-2">
          {lotusPaths}
          <h2 className="text-[2rem] font-bold text-[#442261] px-2 tracking-tight">Our Core Services</h2>
          <div className="transform scale-x-[-1]">{lotusPaths}</div>
        </div>
        <p className="text-[#3b434f] text-[1.1rem] font-medium tracking-wide">Three pillars of wellness. One integrated approach.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1050px] mx-auto px-4">
        {services.map((service, index) => (
          <div key={index} className="bg-white rounded-[24px] px-6 pt-12 pb-14 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-[#f0f2f5] flex flex-col items-center text-center">
            <div className={`w-[105px] h-[105px] rounded-full ${service.bgColor} flex items-center justify-center mb-8 shrink-0`}>
               {service.icon}
            </div>
            <h3 className="text-[1.35rem] font-bold text-[#1f2041] mb-5 tracking-tight">{service.title}</h3>
            <p className="text-[0.95rem] text-[#4a5568] mb-10 leading-[1.65] font-medium block">
              {service.description}
            </p>
            <button className={`mt-auto text-[1.05rem] font-bold flex items-center gap-2 ${service.btnColor} hover:opacity-80 transition-opacity`}>
              Learn More <span className="font-bold text-xl">→</span>
            </button>
          </div>
        ))}
      </div>


    </section>
  );
}
