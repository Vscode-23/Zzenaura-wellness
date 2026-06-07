import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#2d1b54] text-white pt-16 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & Description */}
          <div className="md:col-span-1 border-r border-white/10 pr-6">
            <Link to="/" className="inline-block mb-4">
              <div className="flex items-center gap-2">
                <div className="text-[#009b85] flex flex-col items-center justify-center bg-white/10 p-2 rounded-full">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M12 22C12 22 17 16 17 11C17 7.686 14.761 5 12 5C9.239 5 7 7.686 7 11C7 16 12 22 12 22Z" fill="white" fillOpacity="0.2"/>
                    <path d="M12 22C12 22 4 14 4 9C4 5.686 7.582 3 12 3C16.418 3 20 5.686 20 9C20 14 12 22 12 22Z" stroke="currentColor" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-xl tracking-wide text-white leading-none">ZZENAURA</div>
                  <div className="text-[0.45rem] tracking-[0.2em] text-teal-300 uppercase mt-1">- HOLISTIC WELLNESS STUDIO -</div>
                </div>
              </div>
            </Link>
            <p className="text-sm text-purple-200 mb-6 leading-relaxed opacity-90">
              Integrated care through Yoga, Clinical Nutrition & Psychological Wellness.
            </p>
            <div className="flex gap-3">
               <a href="#" className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors">
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
               </a>
               <a href="#" className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-colors">
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z"/></svg>
               </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-purple-200 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm text-purple-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-sm text-purple-200 hover:text-white transition-colors">Our Services</Link></li>
            </ul>
          </div>

          <div className="md:col-span-1">
             {/* Invisible heading to align with quick links */}
            <h3 className="font-bold text-transparent mb-4 hidden md:block">Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-purple-200 hover:text-white transition-colors">Meet Us</Link></li>
              <li><Link to="/programs" className="text-sm text-purple-200 hover:text-white transition-colors">Programs</Link></li>
              <li><Link to="/blog" className="text-sm text-purple-200 hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-sm text-purple-200 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm text-purple-200">
              <li className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 text-teal-400 shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 text-teal-400 shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <span>hello@zzenaura.com</span>
              </li>
              <li className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 text-teal-400 shrink-0"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span>Kolkata, India</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Value Proposition Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 py-6 border-t border-b border-white/10 text-xs tracking-[0.2em] uppercase text-teal-200 text-center">
           <span>NOURISHING BODY</span>
           <span className="hidden sm:inline">•</span>
           <span>HEALING MIND</span>
           <span className="hidden sm:inline">•</span>
           <span>TRANSFORMING LIVES</span>
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col md:flex-row justify-between items-center text-xs text-purple-300 opacity-80 gap-4">
          <p>© 2024 Zzenaura. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span className="w-px h-3 border-r border-purple-400"></span>
            <Link to="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
