import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User, Phone, Check, ArrowRight } from 'lucide-react';

const CofounderRegistration: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    otp: '',
    otpSent: false,
    otpVerified: false
  });

  const handleSendOTP = () => {
    // In a real implementation, this would call an API to send OTP
    if (formData.email) {
      setFormData({ ...formData, otpSent: true });
      // Simulate OTP sent notification
      alert('OTP sent to your email!');
    }
  };

  const handleVerifyOTP = () => {
    // In a real implementation, this would verify the OTP with an API
    if (formData.otp) {
      setFormData({ ...formData, otpVerified: true });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would submit the form data to an API
    // and then redirect to the profile completion page
    navigate('/profile/cofounder');
  };

  return (
    <div className="min-h-screen bg-[#FEFEFF] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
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
            <span className="text-sm text-gray-600">Job Seeker Registration</span>
            <h1 className="text-xl text-[#051024] font-bold mt-2">Create Your Account</h1>
            <p className="text-sm text-[#051024]/70 mt-2">
              Enter basic details now and complete your profile later
            </p>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-[#F5F5F7] rounded-2xl shadow-xl p-8 border border-[#051024]/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter your full name"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="tel"
                  required
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter your contact number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter your email address"
                />
              </div>
              {!formData.otpSent && (
                <button
                  type="button"
                  onClick={handleSendOTP}
                  className="mt-2 text-sm text-[#051024] hover:text-[#051024]/80"
                >
                  Send verification code
                </button>
              )}
            </div>
            
            {formData.otpSent && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Code <span className="text-red-500">*</span>
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    required
                    value={formData.otp}
                    onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                    placeholder="Enter 6-digit code"
                    maxLength={6}
                  />
                  {!formData.otpVerified && (
                    <button
                      type="button"
                      onClick={handleVerifyOTP}
                      className="px-4 py-3 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90"
                    >
                      Verify
                    </button>
                  )}
                </div>
                {!formData.otpVerified && (
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    className="mt-2 text-sm text-[#051024] hover:text-[#051024]/80"
                  >
                    Resend code
                  </button>
                )}
                {formData.otpVerified && (
                  <div className="flex items-center mt-2 text-green-600">
                    <Check className="h-4 w-4 mr-1" />
                    <span className="text-sm">Email verified</span>
                  </div>
                )}
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center items-center py-3 px-4 rounded-lg font-medium bg-[#051024] text-white hover:bg-[#051024]/90 transition-colors"
              >
                Create Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>

            <div className="text-center pt-4">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-[#051024] hover:text-[#051024]/80">
                  Sign in here
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            After registration, you'll be able to complete your profile and start connecting with startups.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CofounderRegistration;