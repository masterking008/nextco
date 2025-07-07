import React from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import { Users, TrendingUp, Award, Zap, Globe, Target } from 'lucide-react';

const JobSeekersPage: React.FC = () => {
  const benefits = [
    {
      icon: <TrendingUp className="h-8 w-8 text-secondary-600" />,
      title: 'Equity Opportunities',
      description: 'Get equity stakes in promising startups and be part of their growth journey'
    },
    {
      icon: <Zap className="h-8 w-8 text-secondary-600" />,
      title: 'Career Acceleration',
      description: 'Fast-track your career with co-founder roles in innovative companies'
    },
    {
      icon: <Globe className="h-8 w-8 text-secondary-600" />,
      title: 'Global Opportunities',
      description: 'Work with startups from around the world with flexible remote options'
    },
    {
      icon: <Award className="h-8 w-8 text-secondary-600" />,
      title: 'Skill Development',
      description: 'Enhance your skills working on cutting-edge projects and technologies'
    }
  ];

  const sectors = [
    { name: 'Technology', count: '150+ roles', color: 'bg-blue-500' },
    { name: 'Healthcare', count: '80+ roles', color: 'bg-green-500' },
    { name: 'Fintech', count: '120+ roles', color: 'bg-purple-500' },
    { name: 'E-commerce', count: '90+ roles', color: 'bg-orange-500' },
    { name: 'Education', count: '60+ roles', color: 'bg-indigo-500' },
    { name: 'Sustainability', count: '70+ roles', color: 'bg-emerald-500' },
  ];

  const stats = [
    { number: '2000+', label: 'Active Opportunities' },
    { number: '85%', label: 'Success Rate' },
    { number: '₹15L+', label: 'Average Package' },
    { number: '50+', label: 'Partner Startups' }
  ];

  return (
    <div className="min-h-screen bg-[#FEFEFF]">
      <Navigation variant="co-founders" />
      <Hero variant="co-founders" />

      {/* About Section */}
      <section className="py-20 bg-[#FEFEFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Your Next Big Opportunity Awaits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join innovative startups as a co-founder and be part of building the next unicorn. 
              Get equity, accelerate your career, and work on meaningful projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-[#F5F5F7] hover:bg-white hover:shadow-lg transition-all duration-300 border border-[#051024]/10">
                <div className="flex justify-center mb-4">
                  <div className="bg-white/50 p-3 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-[#051024]" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#051024] mb-3">{benefit.title}</h3>
                <p className="text-[#051024]/70">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#051024]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Join the Success Story
            </h2>
            <p className="text-xl text-white/90">
              Thousands of professionals have found their dream roles
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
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

      {/* Trending Sectors */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Trending Sectors
            </h2>
            <p className="text-xl text-gray-600">
              Explore opportunities across various industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-[#051024]/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-[#051024]">{sector.name}</h3>
                  <div className="w-4 h-4 rounded-full bg-[#051024]"></div>
                </div>
                <p className="text-[#051024]/70 mb-4">{sector.count}</p>
                <button className="text-[#051024] font-medium hover:text-[#051024]/80 transition-colors">
                  View Opportunities →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#FEFEFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to land your dream co-founder role
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#051024] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-[#051024] mb-3">Create Your Profile</h3>
              <p className="text-[#051024]/70">
                Showcase your skills, experience, and what you're looking for in your next role
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#051024] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-[#051024] mb-3">Get Discovered</h3>
              <p className="text-[#051024]/70">
                Startups find you based on your skills and interests, or browse available opportunities
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#051024] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-[#051024] mb-3">Start Building</h3>
              <p className="text-[#051024]/70">
                Connect with founders, join their team, and start building the next big thing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Hear from co-founders who found their dream opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'CTO at HealthTech',
                quote: 'Found my dream CTO role with 15% equity. Best career move ever!'
              },
              {
                name: 'Michael Kumar',
                role: 'CPO at EduTech',
                quote: 'Joined as a co-founder and helped scale the company to Series A.'
              },
              {
                name: 'Lisa Patel',
                role: 'CMO at GreenTech',
                quote: 'Amazing platform! Connected with my perfect startup match in just 1 week.'
              }
            ].map((story, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-[#051024]/10">
                <p className="text-[#051024]/70 mb-4 italic">"{story.quote}"</p>
                <div>
                  <h4 className="font-semibold text-[#051024]">{story.name}</h4>
                  <p className="text-sm text-[#051024]/60">{story.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default JobSeekersPage;