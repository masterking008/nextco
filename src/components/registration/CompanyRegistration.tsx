import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Building2, 
  User, 
  Phone, 
  Globe, 
  Users, 
  MapPin,
  Check,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

const CompanyRegistration: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Stage 1: Email Verification
    email: '',
    otp: '',
    
    // Stage 2: Company Details
    companyName: '',
    founderName: '',
    founderEmail: '',
    founderPhone: '',
    website: '',
    companySize: '',
    location: '',
    description: ''
  });

  const navigate = useNavigate();

  const steps = [
    { number: 1, title: 'Email Verification', icon: <Mail className="h-5 w-5" /> },
    { number: 2, title: 'Company Details', icon: <Building2 className="h-5 w-5" /> }
  ];

  const companySizeOptions = [
    'Just me (1)',
    'Small team (2-10)',
    'Growing team (11-50)',
    'Established company (51-200)',
    'Large company (200+)'
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete registration and redirect to post job
      navigate('/post-job');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Verify Your Email</h2>
              <p className="text-[#051024]/70">We'll send you a verification code to confirm your email address</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                placeholder="Enter your email address"
              />
            </div>
            
            {formData.email && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                <input
                  type="text"
                  value={formData.otp}
                  onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                />
                <button className="mt-2 text-sm text-[#051024] hover:text-[#051024]/80">
                  Resend Code
                </button>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Company Information</h2>
              <p className="text-[#051024]/70">Tell us about your company and what you're building</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Name *</label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                placeholder="Enter your company name"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Founder/Key Person Name *</label>
                <input
                  type="text"
                  required
                  value={formData.founderName}
                  onChange={(e) => setFormData({ ...formData, founderName: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.founderPhone}
                  onChange={(e) => setFormData({ ...formData, founderPhone: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="Your phone number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Founder Email *</label>
              <input
                type="email"
                required
                value={formData.founderEmail}
                onChange={(e) => setFormData({ ...formData, founderEmail: e.target.value })}
                className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                placeholder="Your work email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Website</label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                placeholder="https://yourcompany.com"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Size *</label>
                <select
                  required
                  value={formData.companySize}
                  onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                >
                  <option value="">Select company size</option>
                  {companySizeOptions.map((size) => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="e.g., Mumbai, India"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                placeholder="Tell us about your company, mission, and what you're building..."
              />
            </div>

            <div className="bg-[#051024]/5 p-4 rounded-lg border border-[#051024]/10">
              <div className="flex items-center">
                <Check className="h-5 w-5 text-[#051024] mr-2" />
                <span className="text-sm text-[#051024]/80">
                  After registration, you'll be able to post co-founder opportunities and browse profiles.
                </span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFEFF] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 mb-6">
            <img 
              src="/Frame 2.png" 
              alt="NextCO" 
              className="h-10 w-10"
            />
            <span className="text-2xl font-bold text-[#051024]">NextCO</span>
          </Link>
          <div className="mb-4">
            <span className="text-sm text-gray-600">Company Registration</span>
            <h1 className="text-sm text-[#051024]/70 font-medium">Where the best startups find their Co-Founders</h1>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number
                    ? 'bg-[#051024] border-[#051024] text-white'
                    : 'border-[#051024]/20 text-[#051024]/40'
                }`}>
                  {currentStep > step.number ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    step.icon
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-20 h-1 mx-4 ${
                    currentStep > step.number ? 'bg-[#051024]' : 'bg-[#051024]/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <span className="text-sm text-gray-600">
              Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}
            </span>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-[#F5F5F7] rounded-2xl shadow-xl p-8 border border-[#051024]/10">
          {renderStepContent()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:text-[#051024] hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Previous
            </button>

            <button
              onClick={handleNext}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === steps.length
                  ? 'bg-[#051024] text-white hover:bg-[#051024]/90'
                  : 'bg-[#051024] text-white hover:bg-[#051024]/90'
              }`}
            >
              {currentStep === steps.length ? 'Complete & Post Job' : 'Next'}
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyRegistration;