import React from 'react';

export default function Programs() {
  const plans = [
    {
      name: "Starter Wellness",
      price: "$99",
      period: "/month",
      features: ["4 Yoga Sessions per month", "1 Nutritional Consultation", "Access to Community app", "Monthly Wellness Tracker"],
      popular: false
    },
    {
      name: "Holistic Transformation",
      price: "$249",
      period: "/month",
      features: ["Unlimited Yoga Sessions", "Bi-weekly Clinical Nutrition", "2 Psychological Care Sessions", "Personalized Meal Plans", "24/7 Therapist Chat Support"],
      popular: true
    },
    {
      name: "Mindful Retreat",
      price: "$499",
      period: "/quarter",
      features: ["3-Day Weekend Retreat", "Daily Guided Meditation", "Organic Meals Included", "Holistic Assessment"],
      popular: false
    }
  ];

  return (
    <div className="bg-[#fefbf8] pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1b3a4f] mb-6">Structured Programs</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose a wellness journey that fits your goals. Deep, transformative care built around your schedule.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className="relative bg-white rounded-2xl p-8 flex flex-col shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="text-2xl font-bold text-[#1b3a4f] mb-4 text-center">{plan.name}</h3>
              <div className="text-center mb-8">
                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-gray-500 font-medium">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-[#00c9a7] mr-3 font-bold">✓</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-xl font-bold transition-all bg-[#e6f7f4] text-[#009b85] hover:bg-[#d0f0eb]">
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
