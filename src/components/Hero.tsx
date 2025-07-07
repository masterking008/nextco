import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Building2 } from 'lucide-react';

interface HeroProps {
  variant?: 'home' | 'startups' | 'co-founders';
}

const Hero: React.FC<HeroProps> = ({ variant = 'home' }) => {
  const getHeroContent = () => {
    switch (variant) {
      case 'startups':
        return {
          title: 'Find Your Perfect Co-Founder',
          subtitle: 'Connect with talented individuals ready to build the next big thing together',
          icon: <Building2 className="h-12 w-12 text-[#051024]" />,
          primaryCTA: { text: 'Post a Co-Founder Role', link: '/post-job' },
          secondaryCTA: { text: 'Browse Profiles', link: '/browse-profiles' },
        };
      case 'co-founders':
        return {
          title: 'Discover Your Next Opportunity',
          subtitle: 'Join innovative startups and become a co-founder in the next unicorn',
          icon: <Users className="h-12 w-12 text-[#051024]" />,
          primaryCTA: { text: 'Find Opportunities', link: '/find-jobs' },
          secondaryCTA: { text: 'Create Profile', link: '/signup' },
        };
      default:
        return {
          title: 'Where Innovation Meets Opportunity',
          subtitle: 'Connecting visionary entrepreneurs with talented co-founders to build the future',
          icon: <Sparkles className="h-12 w-12 text-[#051024]" />,
          primaryCTA: { text: 'Find Your Next Hire', link: '/startups' },
          secondaryCTA: { text: 'Find Your Next Opportunity', link: '/co-founders' },
        };
    }
  };

  const content = getHeroContent();

  return (
    <div className="relative rounded-[2rem] bg-[radial-gradient(150%_150%_at_top,_#F2F4F9,_#DAE6F5)] px-8 border border-white/5 overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-center py-20">
          <div className="text-center animate-fade-in">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl animate-bounce-soft">
                {content.icon}
              </div>
            </div>

            {/* Main Content */}
            <h1 className="text-4xl md:text-5xl font-bold text-[#051024] mb-6 leading-tight">
              {content.title}
            </h1>

            <p className="text-xl md:text-2xl text-[#051024]/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              {content.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={content.primaryCTA.link}
                className="inline-flex items-center px-8 py-4 bg-[#051024] text-[#F2F4F9] font-semibold rounded-3xl  transition-all duration-300 transform hover:scale-105 shadow-lg hover:bg-[#051024]/90 hover:shadow-xl"
              >
                {content.primaryCTA.text}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link
                to={content.secondaryCTA.link}
                className="inline-flex items-center px-8 py-4 bg-[#F2F4F9] backdrop-blur-sm text-[#051024] font-semibold rounded-3xl hover:bg-white/20 transition-all duration-300 border border-[#051024]/10"
              >
                {content.secondaryCTA.text}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-8 bg-white/50 rounded-full"></div>
      </div> */}
    </div>
  );
};

export default Hero;
