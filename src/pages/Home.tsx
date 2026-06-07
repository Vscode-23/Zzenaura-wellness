import Hero from '../components/home/Hero';
import CoreServices from '../components/home/CoreServices';
import WholePersonCare from '../components/home/WholePersonCare';
import WellnessTeam from '../components/home/WellnessTeam';
import HowItWorks from '../components/home/HowItWorks';
import SpecializedCare from '../components/home/SpecializedCare';
import Testimonials from '../components/home/Testimonials';
import WellnessInsights from '../components/home/WellnessInsights';
import CallToAction from '../components/home/CallToAction';
import HealthPriority from '../components/home/HealthPriority';

export default function Home() {
  return (
    <div className="bg-white/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border-white/50 pb-12">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16 lg:space-y-24 pt-8">
        <CoreServices />
        <HowItWorks />
        <WellnessTeam />
        <SpecializedCare />
        <CallToAction />
        <WholePersonCare />
        <Testimonials />
        <WellnessInsights />
        <HealthPriority />
      </div>
    </div>
  );
}
