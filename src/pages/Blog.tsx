import React from 'react';

export default function Blog() {
  const articles = [
    {
      title: "The Healing Power of Breathwork",
      date: "May 12, 2024",
      category: "Mindfulness",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80",
      excerpt: "Discover simple breathing techniques to reduce anxiety and center your mind during a busy workday."
    },
    {
      title: "Nourishing Your Body with Whole Foods",
      date: "April 28, 2024",
      category: "Nutrition",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80",
      excerpt: "A practical guide to transitioning into a more mindful, plant-rich diet without feeling overwhelmed."
    },
    {
      title: "Yoga Flows for Morning Energy",
      date: "April 15, 2024",
      category: "Movement",
      image: "https://images.unsplash.com/photo-1599901860904-17e08c2d2740?auto=format&fit=crop&q=80",
      excerpt: "Start your day right with these 5 dynamic yoga poses designed to wake up your body and mind."
    }
  ];

  return (
    <div className="bg-[#fefbf8] pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1b3a4f] mb-6">Wellness Insights</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our latest articles, tips, and professional guidance on living a balanced life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3 text-sm">
                  <span className="text-[#00c9a7] font-semibold bg-[#e6f7f4] px-3 py-1 rounded-full">{article.category}</span>
                  <span className="text-gray-400">{article.date}</span>
                </div>
                <h2 className="text-2xl font-bold text-[#1b3a4f] mb-3 group-hover:text-[#009b85] transition-colors">
                  {article.title}
                </h2>
                <p className="text-gray-600 mb-6 flex-1">{article.excerpt}</p>
                <div className="mt-auto">
                  <button className="text-[#1b3a4f] font-semibold border-b-2 border-[#00c9a7] pb-1 hover:text-[#009b85] transition-colors">
                    Read Article
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
