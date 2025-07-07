import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  User, 
  MapPin, 
  Globe, 
  Users, 
  FileText,
  Check,
  Upload,
  Briefcase,
  Tag,
  Bookmark
} from 'lucide-react';

const CompanyProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('company');
  
  // This would typically be fetched from an API based on the logged-in user
  const [companyData, setCompanyData] = useState({
    companyName: 'Acme Inc.',
    founderName: 'Jane Smith',
    founderContact: '+91 9876543210',
    email: 'jane@acmeinc.com',
    logo: null,
    
    // Additional company data
    website: '',
    companySize: '',
    location: '',
    description: '',
    foundingYear: '',
    
    // Industry & Tags
    industry: '',
    tags: [''],
    
    // Team
    team: [{
      name: '',
      role: '',
      bio: '',
      linkedIn: ''
    }],
    
    // Funding
    fundingStage: '',
    fundingAmount: '',
    investors: '',
    
    // Social
    linkedIn: '',
    twitter: '',
    instagram: '',
    
    // Documents
    pitchDeck: null,
    businessPlan: null
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleSave = () => {
    // In a real implementation, this would save the profile data to an API
    alert('Company profile updated successfully!');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'company':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Company Information</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Logo</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#051024]/40 transition-colors">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#051024] hover:text-[#051024]/80">
                      <span>Upload a logo</span>
                      <input type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Website</label>
              <input
                type="url"
                value={companyData.website}
                onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://yourcompany.com"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Size</label>
                <select
                  value={companyData.companySize}
                  onChange={(e) => setCompanyData({ ...companyData, companySize: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                >
                  <option value="">Select company size</option>
                  <option value="Just me (1)">Just me (1)</option>
                  <option value="Small team (2-10)">Small team (2-10)</option>
                  <option value="Growing team (11-50)">Growing team (11-50)</option>
                  <option value="Established company (51-200)">Established company (51-200)</option>
                  <option value="Large company (200+)">Large company (200+)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Founding Year</label>
                <input
                  type="number"
                  value={companyData.foundingYear}
                  onChange={(e) => setCompanyData({ ...companyData, foundingYear: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="e.g., 2022"
                  min="1900"
                  max={new Date().getFullYear()}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={companyData.location}
                onChange={(e) => setCompanyData({ ...companyData, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="e.g., Mumbai, India"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label>
              <textarea
                rows={4}
                value={companyData.description}
                onChange={(e) => setCompanyData({ ...companyData, description: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="Tell us about your company, mission, and what you're building..."
              />
            </div>
          </div>
        );

      case 'industry':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Industry & Tags</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
              <select
                value={companyData.industry}
                onChange={(e) => setCompanyData({ ...companyData, industry: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
              >
                <option value="">Select industry</option>
                <option value="Software & Technology">Software & Technology</option>
                <option value="E-commerce & Retail">E-commerce & Retail</option>
                <option value="Healthcare & Wellness">Healthcare & Wellness</option>
                <option value="Finance & Fintech">Finance & Fintech</option>
                <option value="Education & EdTech">Education & EdTech</option>
                <option value="Food & Agriculture">Food & Agriculture</option>
                <option value="Travel & Hospitality">Travel & Hospitality</option>
                <option value="Media & Entertainment">Media & Entertainment</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Energy & Sustainability">Energy & Sustainability</option>
                <option value="Real Estate & PropTech">Real Estate & PropTech</option>
                <option value="Transportation & Logistics">Transportation & Logistics</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
              <p className="text-xs text-gray-500 mb-2">Add tags that describe your startup (e.g., AI, Mobile, B2B)</p>
              
              {companyData.tags.map((tag, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={tag}
                    onChange={(e) => {
                      const newTags = [...companyData.tags];
                      newTags[index] = e.target.value;
                      setCompanyData({ ...companyData, tags: newTags });
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                    placeholder="Enter a tag"
                  />
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newTags = companyData.tags.filter((_, i) => i !== index);
                        setCompanyData({ ...companyData, tags: newTags });
                      }}
                      className="px-3 py-2 text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              
              <button
                onClick={() => {
                  setCompanyData({
                    ...companyData,
                    tags: [...companyData.tags, '']
                  });
                }}
                className="text-sm text-[#051024] hover:text-[#051024]/80"
              >
                + Add Another Tag
              </button>
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Team Members</h3>
            
            {companyData.team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-[#051024]">Team Member {index + 1}</h4>
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newTeam = companyData.team.filter((_, i) => i !== index);
                        setCompanyData({ ...companyData, team: newTeam });
                      }}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => {
                          const newTeam = [...companyData.team];
                          newTeam[index].name = e.target.value;
                          setCompanyData({ ...companyData, team: newTeam });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        placeholder="Team member's name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                      <input
                        type="text"
                        value={member.role}
                        onChange={(e) => {
                          const newTeam = [...companyData.team];
                          newTeam[index].role = e.target.value;
                          setCompanyData({ ...companyData, team: newTeam });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        placeholder="e.g., CTO, Product Manager"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                    <textarea
                      rows={3}
                      value={member.bio}
                      onChange={(e) => {
                        const newTeam = [...companyData.team];
                        newTeam[index].bio = e.target.value;
                        setCompanyData({ ...companyData, team: newTeam });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="Brief bio or background"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Profile</label>
                    <input
                      type="url"
                      value={member.linkedIn}
                      onChange={(e) => {
                        const newTeam = [...companyData.team];
                        newTeam[index].linkedIn = e.target.value;
                        setCompanyData({ ...companyData, team: newTeam });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="https://linkedin.com/in/profile"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                setCompanyData({
                  ...companyData,
                  team: [
                    ...companyData.team,
                    { name: '', role: '', bio: '', linkedIn: '' }
                  ]
                });
              }}
              className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-[#051024]/40 hover:text-[#051024] transition-colors"
            >
              + Add Another Team Member
            </button>
          </div>
        );

      case 'funding':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Funding Information</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Funding Stage</label>
              <select
                value={companyData.fundingStage}
                onChange={(e) => setCompanyData({ ...companyData, fundingStage: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
              >
                <option value="">Select funding stage</option>
                <option value="Pre-seed">Pre-seed</option>
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
                <option value="Series C+">Series C+</option>
                <option value="Bootstrapped">Bootstrapped</option>
                <option value="Revenue Generating">Revenue Generating</option>
                <option value="Profitable">Profitable</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Funding Amount (if applicable)</label>
              <input
                type="text"
                value={companyData.fundingAmount}
                onChange={(e) => setCompanyData({ ...companyData, fundingAmount: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="e.g., ₹50 Lakhs, $1M"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Investors</label>
              <textarea
                rows={3}
                value={companyData.investors}
                onChange={(e) => setCompanyData({ ...companyData, investors: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="List your investors (if any)"
              />
            </div>
          </div>
        );

      case 'social':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Social Media</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
              <input
                type="url"
                value={companyData.linkedIn}
                onChange={(e) => setCompanyData({ ...companyData, linkedIn: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://linkedin.com/company/yourcompany"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Twitter</label>
              <input
                type="url"
                value={companyData.twitter}
                onChange={(e) => setCompanyData({ ...companyData, twitter: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://twitter.com/yourcompany"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Instagram</label>
              <input
                type="url"
                value={companyData.instagram}
                onChange={(e) => setCompanyData({ ...companyData, instagram: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://instagram.com/yourcompany"
              />
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Documents</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pitch Deck</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#051024]/40 transition-colors">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#051024] hover:text-[#051024]/80">
                      <span>Upload pitch deck</span>
                      <input type="file" className="sr-only" accept=".pdf,.ppt,.pptx" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF, PPT, PPTX up to 20MB</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Business Plan</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#051024]/40 transition-colors">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#051024] hover:text-[#051024]/80">
                      <span>Upload business plan</span>
                      <input type="file" className="sr-only" accept=".pdf,.doc,.docx" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 20MB</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFEFF]">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/Frame 2.png" 
              alt="NextCO" 
              className="h-8 w-8"
            />
            <span className="text-xl font-bold text-[#051024]">NextCO</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link to="/bookmarks" className="flex items-center text-sm text-[#051024] hover:text-[#051024]/80">
              <Bookmark className="h-4 w-4 mr-1" />
              Bookmarks
            </Link>
            <span className="text-sm text-gray-600">Welcome, {companyData.founderName.split(' ')[0]}</span>
            <button className="text-sm text-[#051024] hover:text-[#051024]/80">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#051024]">Complete Your Company Profile</h1>
          <p className="text-gray-600 mt-1">
            Fill in your company details to attract the best co-founders and talent.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="mb-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-3 flex items-center justify-center">
                  <Building2 className="h-10 w-10 text-gray-400" />
                </div>
                <h2 className="font-semibold text-[#051024]">{companyData.companyName}</h2>
                <p className="text-sm text-gray-600">{companyData.email}</p>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => handleTabChange('company')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'company' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Building2 className="h-5 w-5 mr-2" />
                  <span>Company Info</span>
                </button>
                <button
                  onClick={() => handleTabChange('industry')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'industry' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Tag className="h-5 w-5 mr-2" />
                  <span>Industry & Tags</span>
                </button>
                <button
                  onClick={() => handleTabChange('team')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'team' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Users className="h-5 w-5 mr-2" />
                  <span>Team</span>
                </button>
                <button
                  onClick={() => handleTabChange('funding')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'funding' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Briefcase className="h-5 w-5 mr-2" />
                  <span>Funding</span>
                </button>
                <button
                  onClick={() => handleTabChange('social')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'social' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Globe className="h-5 w-5 mr-2" />
                  <span>Social Media</span>
                </button>
                <button
                  onClick={() => handleTabChange('documents')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'documents' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-2" />
                  <span>Documents</span>
                </button>
              </div>
            </div>

            <div className="mt-6 bg-[#051024]/5 p-4 rounded-lg border border-[#051024]/10">
              <div className="flex items-center">
                <Check className="h-5 w-5 text-[#051024] mr-2" />
                <span className="text-sm text-[#051024]/80">
                  Complete your profile to post co-founder opportunities
                </span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {renderTabContent()}

              <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;