import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Users, Building2, ChevronDown } from 'lucide-react';

interface NavigationProps {
  variant?: 'home' | 'startups' | 'co-founders';
}

const Navigation: React.FC<NavigationProps> = ({ variant = 'home' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const location = useLocation();

  const getNavItems = () => {
    switch (variant) {
      case 'startups':
        return {
          main: [
            { label: 'Home', path: '/' },
            { label: 'About Us', path: '/about' },
            { label: 'Contact Us', path: '/contact' },
            { label: 'Post a Co-Founder', path: '/post-job' },
          ],
          auth: [
            { label: 'Login', path: '/login' },
            { label: 'Sign Up', path: '/signup' },
          ]
        };
      case 'co-founders':
        return {
          main: [
            { label: 'Home', path: '/' },
            { label: 'About Us', path: '/about' },
            { label: 'Contact Us', path: '/contact' },
            { label: 'Find Opportunities', path: '/find-jobs' },
          ],
          auth: [
            { label: 'Login', path: '/login' },
            { label: 'Sign Up', path: '/signup' },
          ]
        };
      default:
        return {
          main: [
            { label: 'Home', path: '/' },
            { label: 'About Us', path: '/about' },
            { label: 'Contact Us', path: '/contact' },
            { label: 'For Startups', path: '/startups' },
            { label: 'For Co-founders', path: '/co-founders' },
          ],
          auth: [
            { label: 'Login', path: '/login' },
            { label: 'Sign Up', path: '/signup' },
          ]
        };
    }
  };

  const { main: navItems, auth: authItems } = getNavItems();

  return (
    <nav className="bg-[FEFEFF] top-0 z-50">
      <div className="max-w-9xl py-2 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="https://www.ecell.in/assets/images/logo.webp" 
              alt="NextCO" 
              className="h-12 w-12 invert object-contain"
              draggable="false"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center flex-1 justify-center">
            <div className="flex items-center space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative ${
                    location.pathname === item.path
                      ? 'text-[#051024] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-[#051024] after:rounded-2xl'
                      : 'text-[#051024]/70 hover:text-[#051024]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/login"
              className="px-6 py-3 text-[#051024] text-sm font-medium rounded-2xl border border-[#051024]/20 hover:bg-[#F5F5F7] transition-all duration-300"
            >
              Login
            </Link>
            
            <div className="relative">
              <button
                onClick={() => setIsSignUpOpen(!isSignUpOpen)}
                className="flex items-center px-4 py-3 bg-[#051024] text-[#F2F4F9] text-sm font-medium rounded-2xl hover:bg-[#051024]/90 transition-all duration-300"
              >
                Sign Up
                <ChevronDown className="ml-2 h-4 w-4" />
              </button>
              
              {isSignUpOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-[#051024]/10 p-1 z-50">
                  <div className="space-y-1">
                    <Link
                      to="/register/cofounder"
                      onClick={() => setIsSignUpOpen(false)}
                      className="flex items-center p-4 rounded-lg hover:bg-[#F5F5F7] transition-colors group"
                    >
                      <div className="bg-[#051024]/5 p-2 rounded-lg mr-3 group-hover:bg-[#051024]/10">
                        <Users className="h-5 w-5 text-[#051024]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-[#051024] mb-1">I'm looking for co-founder roles</h4>
                      </div>
                    </Link>
                    
                    <Link
                      to="/register/startups"
                      onClick={() => setIsSignUpOpen(false)}
                      className="flex items-center p-4 rounded-lg hover:bg-[#F5F5F7] transition-colors group"
                    >
                      <div className="bg-[#051024]/5 p-2 rounded-lg mr-3 group-hover:bg-[#051024]/10">
                        <Building2 className="h-5 w-5 text-[#051024]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-[#051024] mb-1">I'm looking for Co-Founders</h4>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 relative ${
                    location.pathname === item.path
                      ? 'text-[#051024] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-[#051024] after:rounded-2xl'
                      : 'text-[#051024]/70 hover:text-[#051024]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-200 mt-4">
                {authItems.map((item, index) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={index === 0 
                      ? "block w-full text-center px-6 py-2 mb-2 text-[#051024] font-medium rounded-2xl border border-[#051024]/20 hover:bg-[#F5F5F7] transition-all duration-300"
                      : "block w-full text-center px-6 py-2 bg-[#051024] text-white font-medium rounded-2xl hover:bg-[#051024]/90 transition-all duration-300"
                    }
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
