import { CalendarHeart, ClipboardList, PenTool, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      title: '1. Book',
      desc: 'Schedule your consultation',
      icon: <CalendarHeart className="w-6 h-6" />,
      color: 'text-[#009b85]',
      bg: 'bg-teal-50'
    },
    {
      title: '2. Assess',
      desc: 'We understand your needs',
      icon: <ClipboardList className="w-6 h-6" />,
      color: 'text-[#84a938]',
      bg: 'bg-[#f4f7eb]'
    },
    {
      title: '3. Plan',
      desc: 'Personalized plan just for you',
      icon: <PenTool className="w-6 h-6" />,
      color: 'text-[#e76fad]',
      bg: 'bg-pink-50'
    },
    {
      title: '4. Transform',
      desc: 'Stay consistent & see real results',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'text-[#8b4ca3]',
      bg: 'bg-purple-50'
    }
  ];

  return (
    <section>
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h2 className="text-3xl font-bold text-[#143247]">How It Works</h2>
        </div>
        <p className="text-gray-600 font-medium">Simple steps to a healthier you.</p>
      </div>

      <div className="relative">
        {/* Connecting dashed line - hidden on mobile */}
        <div className="hidden sm:block absolute top-[32px] left-[10%] right-[10%] border-t-2 border-dashed border-gray-200 z-0"></div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-2xl bg-white ${step.color} flex items-center justify-center mb-4 shadow-sm border-4 border-[#00476b] relative z-10`}>
                <div className={`w-14 h-14 rounded-xl ${step.bg} flex items-center justify-center`}>
                  {step.icon}
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-[11px] text-gray-500 leading-tight max-w-[120px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
