import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Building2, ArrowRight } from 'lucide-react';

const SignUpPage: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<'cofounder' | 'co-founder' | null>(null);
  const navigate = useNavigate();

  const handleOptionSelect = (option: 'cofounder' | 'co-founder') => {
    setSelectedOption(option);
  };

  const handleContinue = () => {
    if (selectedOption === 'cofounder') {
      navigate('/register/cofounder');
    } else if (selectedOption === 'co-founder') {
      navigate('/register/startups');
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFEFF] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-3 mb-8">
            <img 
              src="/Frame 2.png" 
              alt="NextCO" 
              className="h-10 w-10"
            />
            <span className="text-2xl font-bold text-[#051024]">NextCO</span>
          </Link>
          <h2 className="text-3xl font-bold text-[#051024] mb-2">Join NextCO</h2>
          <p className="text-gray-600">Choose your path to get started</p>
        </div>

        {/* Option Selection */}
        <div className="bg-[#F5F5F7] rounded-2xl shadow-xl p-8 border border-[#051024]/10">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Job Seeker Option */}
            <div
              onClick={() => handleOptionSelect('cofounder')}
              className={`relative p-8 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                selectedOption === 'cofounder'
                  ? 'border-[#051024] bg-white shadow-lg'
                  : 'border-[#051024]/20 hover:border-[#051024]/40 hover:shadow-md bg-white'
              }`}
            >
              <div className="text-center">
                <div className={`inline-flex p-4 rounded-full mb-4 ${
                  selectedOption === 'cofounder' ? 'bg-[#051024]/10' : 'bg-[#F5F5F7]'
                }`}>
                  <Users className={`h-8 w-8 ${
                    selectedOption === 'cofounder' ? 'text-[#051024]' : 'text-[#051024]/60'
                  }`} />
                </div>
                <h3 className="text-xl font-semibold text-[#051024] mb-3">
                  I'm looking for a job
                </h3>
                <p className="text-[#051024]/70 mb-4">
                  Find co-founder opportunities and join innovative startups
                </p>
                <div className="space-y-2 text-sm text-[#051024]/60">
                  <div>• Browse co-founder roles</div>
                  <div>• Get equity opportunities</div>
                  <div>• Join promising startups</div>
                </div>
              </div>
              {selectedOption === 'cofounder' && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-[#051024] rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Co-Founder Option */}
            <div
              onClick={() => handleOptionSelect('co-founder')}
              className={`relative p-8 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                selectedOption === 'co-founder'
                  ? 'border-[#051024] bg-white shadow-lg'
                  : 'border-[#051024]/20 hover:border-[#051024]/40 hover:shadow-md bg-white'
              }`}
            >
              <div className="text-center">
                <div className={`inline-flex p-4 rounded-full mb-4 ${
                  selectedOption === 'co-founder' ? 'bg-[#051024]/10' : 'bg-[#F5F5F7]'
                }`}>
                  <Building2 className={`h-8 w-8 ${
                    selectedOption === 'co-founder' ? 'text-[#051024]' : 'text-[#051024]/60'
                  }`} />
                </div>
                <h3 className="text-xl font-semibold text-[#051024] mb-3">
                  I'm looking for Co-Founders
                </h3>
                <p className="text-[#051024]/70 mb-4">
                  Find talented co-founders to build your startup together
                </p>
                <div className="space-y-2 text-sm text-[#051024]/60">
                  <div>• Post co-founder roles</div>
                  <div>• Access verified talent</div>
                  <div>• Build your dream team</div>
                </div>
              </div>
              {selectedOption === 'co-founder' && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-[#051024] rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Continue Button */}
          <div className="mt-8">
            <button
              onClick={handleContinue}
              disabled={!selectedOption}
              className={`w-full flex justify-center items-center py-4 px-6 rounded-lg font-medium transition-all duration-200 ${
                selectedOption
                  ? 'bg-[#051024] text-white hover:bg-[#051024]/90 shadow-lg'
                  : 'bg-[#051024]/20 text-[#051024]/40 cursor-not-allowed'
              }`}
            >
              Continue
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-[#051024] hover:text-[#051024]/80">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;