import React from 'react';
import { 
  Activity, Apple, HeartPulse, Sparkles, 
  Scale, Droplet, Stethoscope, Flower2
} from 'lucide-react';

const YogaPoseIcon = ({ className }: { className?: string; strokeWidth?: number }) => (
  <img 
    src="https://static.vecteezy.com/system/resources/previews/040/478/997/non_2x/meditation-therapy-logo-design-yoga-person-logo-logo-design-template-symbol-icon-creative-vector.jpg" 
    alt="Yoga Therapy icon"
    className={className}
    style={{ objectFit: 'contain', width: '92px', height: '41px' }}
  />
);

const IntestinesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2v2a3 3 0 0 0 3 3v2a3 3 0 0 1-3 3v2a3 3 0 0 0-3 3v2a3 3 0 0 1-3 3h1.5a3 3 0 0 0 3-3v-2a3 3 0 0 1 3-3v-2a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3V2" />
    <path d="M9 13v-2a3 3 0 0 1 3-3" />
    <path d="M15 17v-2a3 3 0 0 1-3-3" />
  </svg>
);

export default function SpecializedCare() {
  const items = [
    { title: 'Yoga Therapy', desc: 'Personalized\ntherapeutic sessions', icon: YogaPoseIcon, color: 'text-[#f7a042]' },
    { title: 'Nutrition', desc: 'Sustainable\nnutritional\nadjustments', icon: Apple, color: 'text-[#33c9a1]' },
    { title: 'PCOS Support', desc: 'Holistic protocols\ncombining diet\n& yoga', icon: HeartPulse, color: 'text-[#ff6b9e]' },
    { title: 'Gut Health', desc: 'Dietary resets for\nthe digestive\nsystem', icon: ({ className }: { className?: string }) => <img src="https://karviva.com/wp-content/uploads/2023/12/Digestive-Support-1024x1024.png" alt="Gut Health icon" className={className} style={{ objectFit: 'contain', width: '39px', height: '32px' }} />, color: 'text-[#41c9a1]' },
    { title: 'Weight Management', desc: 'Healthy weight,\nsustainable\nlifestyle', icon: Scale, color: 'text-[#ff74a4]' },
    { title: 'Thyroid Wellness', desc: 'Nutrition & lifestyle\nsupport for thyroid\nbalance', icon: Activity, color: 'text-[#2bc9a1]' },
    { title: 'Diabetes Care', desc: 'Diet & lifestyle\nmanagement\nfor diabetes', icon: Droplet, color: 'text-[#b91c1c]' },
    { title: 'Women\'s Health', desc: 'Care for every stage\nof a woman\'s\nlife', icon: Stethoscope, color: 'text-[#ff74a4]' },
  ];

  const getBorders = (index: number) => {
    const fixedBorders = [
      "border-b border-r border-gray-100/70",
      "border-b max-md:border-r-0 md:border-r border-gray-100/70",
      "border-b border-r border-gray-100/70",
      "border-b max-md:border-r-0 md:border-r-0 border-gray-100/70",
      "max-md:border-b border-r border-gray-100/70",
      "max-md:border-b max-md:border-r-0 md:border-r border-gray-100/70",
      "border-r border-gray-100/70",
      ""
    ];
    return fixedBorders[index];
  };

  return (
    <section className="relative w-full">
      {/* Decorative background blobs to make the glass effect visible */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transform -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transform -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="relative bg-white/20 backdrop-blur-[20px] rounded-[2rem] p-6 lg:p-10 shadow-[0_8px_32px_rgba(31,38,135,0.07)] border border-white/50 max-w-[900px] mx-auto overflow-hidden">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Flower2 className="w-5 h-5 text-[#bd93e8] stroke-[2]" />
            <h2 className="text-2xl sm:text-[1.75rem] font-bold text-[#5c378e]">Specialized Care</h2>
            <Flower2 className="w-5 h-5 text-[#bd93e8] stroke-[2]" />
          </div>
          <p className="text-[#1a384f] font-medium text-[15px]">Programs designed for your wellness journey.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 pt-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className={`flex flex-col items-center text-center p-4 lg:p-6 group cursor-pointer hover:bg-gray-50/50 transition-colors ${getBorders(index)}`}
              >
                <div className={`mb-3 ${item.color} transform transition-transform group-hover:scale-110`}>
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-[14px] font-bold text-[#1a384f] mb-1.5 leading-tight">{item.title}</h3>
                <p className="text-[12px] text-[#3b4b5e] leading-[1.3] whitespace-pre-line font-medium w-full">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
