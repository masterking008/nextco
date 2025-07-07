import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import { 
  Building2, 
  User, 
  MapPin, 
  Clock, 
  DollarSign, 
  Mail,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';

const PostJob: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    responsibilities: '',
    primaryRole: '',
    preferredSkills: '',
    workLocation: 'On-site',
    specificLocation: '',
    acceptRemoteGlobal: false,
    remoteLocations: '',
    expectedHours: '',
    currency: 'INR',
    equityRange: '',
    noEquity: false,
    salaryRange: '',
    recruiterName: '',
    recruiterEmail: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const primaryRoleOptions = [
    'Product Management',
    'Engineering/Technology',
    'Business Development',
    'Marketing',
    'Sales',
    'Operations',
    'Design',
    'Finance',
    'HR/People Operations',
    'Customer Success'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Job posting data:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#FEFEFF]">
        <Navigation variant="companies" />
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="bg-[#F5F5F7] p-8 rounded-2xl border border-[#051024]/10">
            <CheckCircle className="h-16 w-16 text-[#051024] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-[#051024] mb-4">
              Co-Founder Role Posted Successfully!
            </h2>
            <p className="text-[#051024]/70 mb-8">
              Your job posting is now live. We'll start matching you with qualified candidates 
              and send you profiles of potential co-founders.
            </p>
            <div className="space-y-4">
              <Link
                to="/companies"
                className="inline-block bg-[#051024] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#051024]/90 transition-colors"
              >
                View Dashboard
              </Link>
              <div>
                <Link
                  to="/post-job"
                  onClick={() => setIsSubmitted(false)}
                  className="text-[#051024] hover:text-[#051024]/80 font-medium"
                >
                  Post Another Role
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FEFEFF]">
      <Navigation variant="companies" />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/companies"
            className="inline-flex items-center text-gray-600 hover:text-[#051024] mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Companies
          </Link>
          <h1 className="text-3xl font-bold text-[#051024] mb-2">Post a Co-Founder Role</h1>
          <p className="text-gray-600">
            Find the perfect co-founder for your startup by creating a detailed job posting
          </p>
        </div>

        {/* Form */}
        <div className="bg-[#F5F5F7] rounded-2xl shadow-lg p-8 border border-[#051024]/10">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#051024] flex items-center">
                <Building2 className="h-6 w-6 mr-2 text-[#051024]" />
                Role Details
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="e.g., Co-Founder & CTO"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Responsibilities of Co-Founder *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="Describe the key responsibilities and expectations for this co-founder role..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Role/Area of Responsibility *
                </label>
                <select
                  required
                  value={formData.primaryRole}
                  onChange={(e) => setFormData({ ...formData, primaryRole: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                >
                  <option value="">Select primary role</option>
                  {primaryRoleOptions.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Skills
                </label>
                <textarea
                  rows={3}
                  value={formData.preferredSkills}
                  onChange={(e) => setFormData({ ...formData, preferredSkills: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="List the skills and experience you're looking for..."
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#051024] flex items-center">
                <MapPin className="h-6 w-6 mr-2 text-[#051024]" />
                Work Location
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location Type *
                </label>
                <select
                  required
                  value={formData.workLocation}
                  onChange={(e) => setFormData({ ...formData, workLocation: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                >
                  <option value="On-site">On-site</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              {(formData.workLocation === 'On-site' || formData.workLocation === 'Hybrid') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Office Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.specificLocation}
                    onChange={(e) => setFormData({ ...formData, specificLocation: e.target.value })}
                    className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                    placeholder="e.g., Mumbai, India"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={formData.acceptRemoteGlobal}
                    onChange={(e) => setFormData({ ...formData, acceptRemoteGlobal: e.target.checked })}
                    className="h-4 w-4 text-[#051024] focus:ring-[#051024] border-[#051024]/20 rounded"
                  />
                  <label className="ml-2 text-sm text-[#051024]">
                    Accept remote co-founders from anywhere in the world
                  </label>
                </div>

                {!formData.acceptRemoteGlobal && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Where are you willing to hire from?
                    </label>
                    <input
                      type="text"
                      value={formData.remoteLocations}
                      onChange={(e) => setFormData({ ...formData, remoteLocations: e.target.value })}
                      className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                      placeholder="e.g., India, Southeast Asia"
                    />
                  </div>
                )}
              </div>
            </div>


            {/* Compensation */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#051024] flex items-center">
                <DollarSign className="h-6 w-6 mr-2 text-[#051024]" />
                Salary & Equity
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <div>
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={formData.noEquity}
                    onChange={(e) => setFormData({ ...formData, noEquity: e.target.checked })}
                    className="h-4 w-4 text-[#051024] focus:ring-[#051024] border-[#051024]/20 rounded"
                  />
                  <label className="ml-2 text-sm text-[#051024]">
                    No equity offered
                  </label>
                </div>

                {!formData.noEquity && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Equity Range
                    </label>
                    <input
                      type="text"
                      value={formData.equityRange}
                      onChange={(e) => setFormData({ ...formData, equityRange: e.target.value })}
                      className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                      placeholder="e.g., 5-15%, 10-20%"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Salary Range
                </label>
                <input
                  type="text"
                  value={formData.salaryRange}
                  onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                  className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                  placeholder="e.g., ₹10-20 LPA, $50k-80k, Equity only"
                />
              </div>
            </div>

            {/* Recruiter Details */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#051024] flex items-center">
                <User className="h-6 w-6 mr-2 text-[#051024]" />
                Contact Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recruiter Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.recruiterName}
                    onChange={(e) => setFormData({ ...formData, recruiterName: e.target.value })}
                    className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.recruiterEmail}
                    onChange={(e) => setFormData({ ...formData, recruiterEmail: e.target.value })}
                    className="w-full px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                    placeholder="your.email@company.com"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-200">
              <button
                type="submit"
                className="w-full bg-[#051024] text-white py-4 px-6 rounded-lg font-medium hover:bg-[#051024]/90 transition-all duration-200 shadow-lg"
              >
                Post Co-Founder Role
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostJob;