import { Leaf } from 'lucide-react';

export default function WellnessTeam() {
  const team = [
    {
      role: 'Clinical Nutritionist',
      desc: 'Diet plans for metabolic health, PCOS, thyroid, diabetes & more.',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      bgColor: 'bg-green-50'
    },
    {
      role: 'Yoga Therapist',
      desc: 'Therapeutic yoga for pain relief, hormonal balance, stress & lifestyle disorders.',
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80',
      bgColor: 'bg-purple-50'
    },
    {
      role: 'Psychologist',
      desc: 'Emotional wellness, stress management, and mindset transformation.',
      img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
      bgColor: 'bg-blue-50'
    }
  ];

  return (
    <section>
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
           <h2 className="text-3xl font-bold text-[#143247]">Meet Our Wellness Team</h2>
        </div>
        <p className="text-gray-600 font-medium">Experts who care. Guidance you can trust.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {team.map((member, index) => (
          <div key={index} className="flex flex-col items-center border border-gray-100 rounded-3xl overflow-hidden bg-white shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md">
            <div className={`w-full h-[382px] ${member.bgColor} flex items-end justify-center pt-8 px-4`}>
                <img src={member.img} alt={member.role} className="w-full h-full object-cover object-top rounded-t-xl" />
            </div>
            <div className="p-5 text-center flex-grow flex flex-col justify-center">
              <h3 className="text-base font-bold text-gray-900 mb-2">{member.role}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{member.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 rounded-3xl p-6 sm:p-10 text-white text-center flex items-center justify-center relative overflow-hidden shadow-2xl border border-gray-200/50 min-h-[200px]">
         <div 
           className="absolute inset-0 z-0 pointer-events-none" 
           style={{ 
             backgroundImage: 'url(https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80)', 
             backgroundSize: 'cover', 
             backgroundPosition: 'center' 
           }}
         ></div>
         {/* Subtle overlay to ensure text contrast while keeping leaves visible */}
         <div className="absolute inset-0 z-0 bg-black/20"></div>
         
         {/* Glass effect only on the text card */}
         <div className="relative z-10 bg-white/20 backdrop-blur-md border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.2)] rounded-2xl py-8 px-6 w-full max-w-lg mx-auto transform transition-transform hover:scale-[1.02] duration-300">
           <h3 className="text-2xl font-bold mb-2 drop-shadow-md text-white">One Team. Integrated Care.</h3>
           <p className="text-white font-medium drop-shadow-md">For Your Complete Well-Being.</p>
         </div>
      </div>
    </section>
  );
}
