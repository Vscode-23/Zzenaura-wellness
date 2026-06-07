import { ArrowRight } from 'lucide-react';

export default function WellnessInsights() {
  const insights = [
    {
      category: 'STRESS MANAGEMENT',
      title: 'Simple Daily Habits to Reduce Stress',
      img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80',
      badgeColor: 'bg-teal-100 text-teal-800'
    },
    {
      category: 'NUTRITION',
      title: 'Gut Health: The Key to Overall Wellness',
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80',
      badgeColor: 'bg-green-100 text-green-800'
    },
    {
      category: 'YOGA',
      title: '5 Yoga Poses for Hormonal Balance',
      img: 'https://www.stockvault.net/data/2018/08/14/253777/preview16.jpg',
      badgeColor: 'bg-pink-100 text-pink-800'
    }
  ];

  return (
    <section>
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="h-px bg-gray-400/40 flex-1 max-w-[50px]"></div>
          <span className="text-gray-800 font-semibold tracking-[0.2em] text-sm uppercase">NOURISH • HEAL • THRIVE</span>
          <div className="h-px bg-gray-400/40 flex-1 max-w-[50px]"></div>
        </div>
        <h2 className="text-2xl font-bold text-[#143247] mb-2">Wellness Insights</h2>
        <p className="text-gray-600 font-medium">Tips, guidance & inspiration for your daily life.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="rounded-xl overflow-hidden mb-4 aspect-[4/3]">
              <img 
                src={insight.img} 
                alt={insight.title} 
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-1">
              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mb-2 ${insight.badgeColor}`}>
                {insight.category}
              </span>
              <h3 className="text-sm font-bold text-gray-900 mb-2 leading-tight group-hover:text-[#009b85] transition-colors">
                {insight.title}
              </h3>
              <button className="text-xs font-semibold flex items-center gap-1 text-[#009b85]">
                Read More <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
