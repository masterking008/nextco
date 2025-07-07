import React from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import { Building2, Users, TrendingUp, Award, Target, Zap } from 'lucide-react';

const CompaniesPage: React.FC = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: 'Access Top Talent',
      description: 'Connect with pre-screened candidates from premier institutions like IIT Bombay'
    },
    {
      icon: <Target className="h-8 w-8 text-primary-600" />,
      title: 'Perfect Matching',
      description: 'Our AI-powered algorithm finds co-founders that align with your vision and values'
    },
    {
      icon: <Zap className="h-8 w-8 text-primary-600" />,
      title: 'Fast Hiring',
      description: 'Streamlined process to connect with potential co-founders in record time'
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: 'Proven Results',
      description: 'Join 500+ successful partnerships formed through our platform'
    }
  ];

  const stats = [
    { number: '1000+', label: 'Active Candidates' },
    { number: '500+', label: 'Successful Matches' },
    { number: '95%', label: 'Satisfaction Rate' },
    { number: '30+', label: 'Countries Reached' }
  ];

  return (
    <div className="min-h-screen bg-[#FEFEFF]">
      <Navigation variant="startups" />
      <Hero variant="startups" />

      {/* About Section */}
      <section className="py-20 bg-[#FEFEFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Build Your Dream Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Finding the right co-founder is crucial for startup success. Our platform connects you 
              with passionate individuals ready to build something extraordinary together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-[#F5F5F7] hover:bg-white hover:shadow-lg transition-all duration-300 border border-[#051024]/10">
                <div className="flex justify-center mb-4">
                  <div className="bg-white/50 p-3 rounded-lg">
                    <Users className="h-8 w-8 text-[#051024]" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#051024] mb-3">{feature.title}</h3>
                <p className="text-[#051024]/70">{feature.description}</p>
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
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-white/90">
              Our numbers speak for themselves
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

      {/* How It Works */}
      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to find your perfect co-founder
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#051024] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-[#051024] mb-3">Create Your Profile</h3>
              <p className="text-[#051024]/70">
                Tell us about your startup, vision, and what kind of co-founder you're looking for
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#051024] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-[#051024] mb-3">Get Matched</h3>
              <p className="text-[#051024]/70">
                Our algorithm finds candidates that match your requirements and company culture
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#051024] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-[#051024] mb-3">Connect & Hire</h3>
              <p className="text-[#051024]/70">
                Interview candidates and find your perfect co-founder to build something amazing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#FEFEFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#051024] mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-[#051024]/70">
              Hear from founders who found their perfect co-founders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh Kumar',
                company: 'TechInnovate',
                quote: 'Found my CTO through NextCO. Best decision for our startup!'
              },
              {
                name: 'Priya Sharma',
                company: 'GreenTech Solutions',
                quote: 'The matching algorithm is incredible. Found the perfect business co-founder.'
              },
              {
                name: 'Amit Patel',
                company: 'FinanceFlow',
                quote: 'Within 2 weeks, I connected with my now co-founder. Amazing platform!'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-[#F5F5F7] p-6 rounded-xl border border-[#051024]/10">
                <p className="text-[#051024]/70 mb-4 italic">"{testimonial.quote}"</p>
                <div>
                  <h4 className="font-semibold text-[#051024]">{testimonial.name}</h4>
                  <p className="text-sm text-[#051024]/60">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompaniesPage;