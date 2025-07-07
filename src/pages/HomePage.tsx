import React, { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import HomePageCards from '../components/HomePageCards';
import { 
  Users, 
  Building2, 
  TrendingUp, 
  Target,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

const HomePage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.querySelector('.why-choose-section');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);



  return (
    <div className="min-h-screen bg-[#FEFEFF] px-2">
      <Navigation />
      <Hero />
      
      {/* Featured Cards Section */}
      <HomePageCards />

      {/* Why Choose Us Section */}
      <section className={`py-20 why-choose-section ${isVisible ? 'animate-fade-in' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Why Choose NextCO?
            </h2>
            <p className="text-xl text-[#051024]/70 max-w-3xl mx-auto">
              We understand both sides of the equation - what co-founders want and what startups need
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Job Seekers */}
            <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
              <div className="flex items-center mb-6">
                <Users className="h-8 w-8 text-[#051024] mr-3" />
                <h3 className="text-2xl font-bold text-[#051024]">Why Co-founders Love Us</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Zap className="h-5 w-5 text-[#051024] mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#051024]">Equity Opportunities</h4>
                    <p className="text-[#051024]/70">Get equity stakes in promising startups</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-[#051024] mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#051024]">Career Growth</h4>
                    <p className="text-[#051024]/70">Accelerate your career with co-founder roles</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Globe className="h-5 w-5 text-[#051024] mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#051024]">Remote Flexibility</h4>
                    <p className="text-[#051024]/70">Work from anywhere with global opportunities</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Companies */}
            <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
              <div className="flex items-center mb-6">
                <Building2 className="h-8 w-8 text-[#051024] mr-3" />
                <h3 className="text-2xl font-bold text-[#051024]">Why Startups Choose Us</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Shield className="h-5 w-5 text-[#051024] mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#051024]">Verified Talent</h4>
                    <p className="text-[#051024]/70">Pre-screened candidates from top institutions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Target className="h-5 w-5 text-[#051024] mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#051024]">Perfect Match</h4>
                    <p className="text-[#051024]/70">AI-powered matching for ideal co-founders</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Zap className="h-5 w-5 text-[#051024] mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#051024]">Fast Hiring</h4>
                    <p className="text-[#051024]/70">Reduce time-to-hire with our streamlined process</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



    </div>
  );
};

export default HomePage;