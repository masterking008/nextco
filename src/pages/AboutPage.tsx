import React, { useEffect, useRef, useState } from 'react';
import Navigation from '../components/Navigation';
import { 
  Target, 
  Award, 
  Users, 
  TrendingUp, 
  Shield, 
  Zap,
  Heart,
  Globe,
  CheckCircle,
  Star
} from 'lucide-react';

const AboutPage: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

  const aboutRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        },
        { threshold: 0.1 }
      );
  
      if (aboutRef.current) {
        observer.observe(aboutRef.current);
      }
  
      return () => observer.disconnect();
    }, []);
  

  const stats = [
    { number: '500+', label: 'Successful Matches' },
    { number: '1000+', label: 'Active Users' },
    { number: '₹100Cr+', label: 'Startup Valuations' },
    { number: '25+', label: 'Cities Covered' }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8 text-[#051024]" />,
      title: 'Mission-Driven',
      description: 'Democratizing entrepreneurship by connecting visionary founders with talented co-founders'
    },
    {
      icon: <Shield className="h-8 w-8 text-[#051024]" />,
      title: 'Trust & Transparency',
      description: 'Verified profiles and transparent processes ensure quality connections'
    },
    {
      icon: <Zap className="h-8 w-8 text-[#051024]" />,
      title: 'Innovation First',
      description: 'Leveraging cutting-edge technology to create meaningful partnerships'
    },
    {
      icon: <Heart className="h-8 w-8 text-[#051024]" />,
      title: 'Community Focus',
      description: 'Building a supportive ecosystem for entrepreneurs and co-founders'
    }
  ];

  const team = [
    {
      name: 'E-Cell IIT Bombay',
      role: 'Founding Organization',
      description: '25+ years of nurturing India\'s startup ecosystem'
    },
    {
      name: 'NextCO Team',
      role: 'Product & Engineering',
      description: 'Passionate builders creating the future of co-founder matching'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FEFEFF]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#051024] mb-6">
            About NextCO
          </h1>
          <p className="text-xl text-[#051024]/70 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to democratize entrepreneurship by connecting visionary founders 
            with talented co-founders, creating partnerships that build the future.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#051024]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/90 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#051024] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-[#051024]/70">
                <p>
                  Born from the entrepreneurial spirit of IIT Bombay's E-Cell, NextCO emerged 
                  from a simple observation: great ideas need great teams, but finding the right 
                  co-founder is one of the biggest challenges entrepreneurs face.
                </p>
                <p>
                  With over 25 years of experience in nurturing startups and having witnessed 
                  the birth of unicorns, we understood that successful ventures are built on 
                  strong partnerships between complementary co-founders.
                </p>
                <p>
                  NextCO bridges this gap by creating a platform where innovation meets 
                  opportunity, where visionary entrepreneurs connect with talented individuals 
                  ready to build the next big thing together.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
              <div className="flex items-center mb-6">
                <Award className="h-8 w-8 text-[#051024] mr-3" />
                <h3 className="text-2xl font-bold text-[#051024]">E-Cell IIT Bombay Legacy</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/70">500+ successful startups incubated</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/70">₹10,000+ Cr collective market cap</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/70">Multiple unicorns and industry leaders</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/70">25+ years of entrepreneurial excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* About Section */}
      <section ref={aboutRef} className="py-20 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid md:grid-cols-2 gap-16 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {/* About NextCO */}
            <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
              <div className="flex items-center mb-6">
                <div className="bg-[#051024]/5 p-3 rounded-lg mr-4">
                  <Target className="h-8 w-8 text-[#051024]" />
                </div>
                <h2 className="text-3xl font-bold text-[#051024]">About NextCO</h2>
              </div>
              <p className="text-[#051024]/70 leading-relaxed mb-6">
                NextCO is India's premier platform connecting innovative startups with talented co-founders. 
                We bridge the gap between visionary ideas and exceptional execution, creating partnerships 
                that drive the future of entrepreneurship.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/80">Verified startup profiles</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/80">Curated talent network</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/80">Smart matching algorithm</span>
                </div>
              </div>
            </div>

            {/* About E-Cell IIT Bombay */}
            <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
              <div className="flex items-center mb-6">
                <div className="bg-[#051024]/5 p-3 rounded-lg mr-4">
                  <Award className="h-8 w-8 text-[#051024]" />
                </div>
                <h2 className="text-3xl font-bold text-[#051024]">About E-Cell IIT Bombay</h2>
              </div>
              <p className="text-[#051024]/70 leading-relaxed mb-6">
                The Entrepreneurship Cell at IIT Bombay is one of India's most prestigious startup ecosystems. 
                With a legacy of nurturing unicorns and industry leaders, E-Cell provides the foundation for 
                NextCO's mission to democratize entrepreneurship.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/80">25+ years of excellence</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/80">500+ successful startups</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-[#051024] mr-3" />
                  <span className="text-[#051024]/80">₹10,000+ Cr market cap</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Our Values
            </h2>
            <p className="text-xl text-[#051024]/70">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-[#051024]/10 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-[#051024]/5 p-3 rounded-lg">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#051024] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#051024]/70">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="bg-[#051024]/5 p-6 rounded-2xl">
              <Globe className="h-12 w-12 text-[#051024]" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-[#051024] mb-6">
            Our Vision
          </h2>
          <p className="text-xl text-[#051024]/70 leading-relaxed mb-8">
            To become the global platform where every entrepreneur finds their perfect co-founder, 
            creating a world where great ideas never fail due to lack of the right partnership.
          </p>
          <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
            <h3 className="text-2xl font-bold text-[#051024] mb-4">
              Join the Revolution
            </h3>
            <p className="text-[#051024]/70 mb-6">
              Whether you're a visionary founder looking for a co-founder or a talented individual 
              ready to build something extraordinary, NextCO is your launchpad to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/companies"
                className="inline-flex items-center px-8 py-4 bg-[#051024] text-white font-semibold rounded-3xl hover:bg-[#051024]/90 transition-all duration-300"
              >
                Find Co-Founders
              </a>
              <a
                href="/cofounders"
                className="inline-flex items-center px-8 py-4 bg-white text-[#051024] font-semibold rounded-3xl border border-[#051024]/20 hover:bg-[#F5F5F7] transition-all duration-300"
              >
                Explore Opportunities
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Behind NextCO
            </h2>
            <p className="text-xl text-[#051024]/70">
              Built by entrepreneurs, for entrepreneurs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border border-[#051024]/10 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-[#051024]/5 p-4 rounded-full">
                    <Users className="h-8 w-8 text-[#051024]" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#051024] mb-2">
                  {member.name}
                </h3>
                <p className="text-[#051024]/60 mb-4 font-medium">
                  {member.role}
                </p>
                <p className="text-[#051024]/70">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;