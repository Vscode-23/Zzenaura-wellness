import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "Zzenaura changed the way I look at my health. The combination of yoga, nutrition and mental support is truly holistic.",
      author: "Ananya S.",
      rating: 5,
      bg: "bg-teal-50/40 backdrop-blur-xl border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)]"
    },
    {
      text: "Finally, a place that understands PCOS in a complete way. I feel more energetic and positive than ever.",
      author: "Priyanka D.",
      rating: 5,
      bg: "bg-pink-50/40 backdrop-blur-xl border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)]"
    }
  ];

  return (
    <section className="relative w-full">
      {/* Decorative background blobs to make the glass effect visible */}
      <div className="absolute top-1/2 left-0 w-48 h-48 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 transform -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-48 h-48 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 transform -translate-y-1/2 pointer-events-none"></div>

      <div className="relative text-center mb-8">
        <h2 className="text-2xl font-bold text-[#143247]">What Our Clients Say</h2>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
        {testimonials.map((testimonial, index) => (
          <div key={index} className={`rounded-2xl p-6 relative ${testimonial.bg} border`}>
            <Quote className={`absolute top-4 right-4 w-10 h-10 opacity-10 ${index === 0 ? 'text-teal-600' : 'text-pink-600'}`} />
            
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            
            <p className="text-sm text-gray-700 italic mb-6 leading-relaxed relative z-10">"{testimonial.text}"</p>
            
            <div className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <div className="w-6 h-px bg-gray-300"></div>
              {testimonial.author}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
