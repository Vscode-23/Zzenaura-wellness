import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Programs', path: '/programs' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`absolute top-0 left-0 w-full z-50 h-[72px] flex items-center ${isHome ? 'bg-transparent text-gray-900' : 'bg-white/95 backdrop-blur-sm text-gray-900 shadow-sm'}`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className={`w-8 h-8 ${isHome ? 'text-gray-900' : 'text-gray-900'}`} /> : <Menu className={`w-8 h-8 ${isHome ? 'text-gray-900' : 'text-gray-900'}`} />}
            </button>
            <Link to="/" className="flex flex-col">
              <div className="flex items-center gap-2">
                <div className={`font-normal text-2xl tracking-wide ${isHome ? 'text-gray-900' : 'text-[#2d1b54]'} leading-none lowercase hidden md:block`}>zzenaura</div>
                <div className={`font-normal text-xl tracking-wide ${isHome ? 'text-gray-900' : 'text-[#2d1b54]'} leading-none lowercase md:hidden`}>zzenaura</div>
              </div>
              <div className={`font-bold text-[0.45rem] sm:text-[0.55rem] tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-1 text-[#00476B]`}>- HOLISTIC WELLNESS STUDIO -</div>
              <div className={`font-bold text-[0.45rem] sm:text-[0.5rem] tracking-wider uppercase mt-0.5 text-[#00476B]`}>YOGA • NUTRITION • MENTAL WELLNESS</div>
            </Link>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-2 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#00c9a7] text-white shadow-md transform scale-105' 
                      : (isHome 
                          ? 'bg-white/20 text-gray-900 hover:bg-white/50 backdrop-blur-md hover:shadow-sm' 
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-200 hover:text-gray-900')
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Link to="/contact" className="bg-[#00c9a7] hover:bg-[#00b396] text-white px-5 py-2.5 sm:px-6 sm:py-2.5 rounded-full text-sm font-semibold transition-colors flex items-center gap-2 shadow-md">
              Book now
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-[72px] left-0 w-full bg-white shadow-lg border-t border-gray-100 flex flex-col p-4 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `text-base font-semibold py-3 border-b border-gray-50 ${
                  isActive ? 'text-[#009b85]' : 'text-gray-700'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
