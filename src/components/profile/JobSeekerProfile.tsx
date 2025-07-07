import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Users, 
  MapPin, 
  FileText,
  Check,
  Upload,
  Bookmark
} from 'lucide-react';

const JobSeekerProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('about');
  
  // This would typically be fetched from an API based on the logged-in user
  const [userData, setUserData] = useState({
    fullName: 'John Doe',
    contactNumber: '+91 9876543210',
    email: 'john.doe@example.com',
    
    // Additional profile data
    preferredRole: '',
    yearsOfExperience: '',
    country: '',
    zipCode: '',
    state: '',
    city: '',
    introduction: '',
    profilePhoto: null,
    
    // Education
    education: [{
      instituteName: '',
      degree: '',
      graduatingYear: '',
      grade: ''
    }],
    
    // Experience
    experiences: [{
      title: '',
      company: '',
      isCurrentRole: false,
      startDate: '',
      endDate: '',
      description: ''
    }],
    
    // Skills
    primarySkill: '',
    otherSkills: [''],
    
    // Social Profiles
    linkedIn: '',
    github: '',
    portfolio: '',
    
    // Preferences
    status: 'Ready to interview',
    responsibilityAreas: [],
    workLocations: [],
    remoteWork: false,
    
    // Resume
    resume: null
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleSave = () => {
    // In a real implementation, this would save the profile data to an API
    alert('Profile updated successfully!');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Personal Information</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Profile Photo</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#051024]/40 transition-colors">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#051024] hover:text-[#051024]/80">
                      <span>Upload a photo</span>
                      <input type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Preferred Role</label>
                <input
                  type="text"
                  value={userData.preferredRole}
                  onChange={(e) => setUserData({ ...userData, preferredRole: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="e.g. Frontend Developer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                <input
                  type="number"
                  value={userData.yearsOfExperience}
                  onChange={(e) => setUserData({ ...userData, yearsOfExperience: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter years of experience"
                  min="0"
                  max="50"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <input
                  type="text"
                  value={userData.country}
                  onChange={(e) => setUserData({ ...userData, country: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter your country"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ZIP/PIN Code</label>
                <input
                  type="text"
                  value={userData.zipCode}
                  onChange={(e) => setUserData({ ...userData, zipCode: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter ZIP/PIN code"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                <input
                  type="text"
                  value={userData.state}
                  onChange={(e) => setUserData({ ...userData, state: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter your state"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <input
                  type="text"
                  value={userData.city}
                  onChange={(e) => setUserData({ ...userData, city: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                  placeholder="Enter your city"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Short Introduction</label>
              <textarea
                rows={4}
                value={userData.introduction}
                onChange={(e) => setUserData({ ...userData, introduction: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="Tell us about yourself in a few sentences..."
              />
            </div>
          </div>
        );

      case 'education':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Education Details</h3>
            
            {userData.education.map((edu, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-[#051024]">Education {index + 1}</h4>
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newEducation = userData.education.filter((_, i) => i !== index);
                        setUserData({ ...userData, education: newEducation });
                      }}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Institute Name</label>
                    <input
                      type="text"
                      value={edu.instituteName}
                      onChange={(e) => {
                        const newEducation = [...userData.education];
                        newEducation[index].instituteName = e.target.value;
                        setUserData({ ...userData, education: newEducation });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="Enter institute name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Degree</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => {
                          const newEducation = [...userData.education];
                          newEducation[index].degree = e.target.value;
                          setUserData({ ...userData, education: newEducation });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        placeholder="e.g., B.Tech Computer Science"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Graduating Year</label>
                      <input
                        type="number"
                        value={edu.graduatingYear}
                        onChange={(e) => {
                          const newEducation = [...userData.education];
                          newEducation[index].graduatingYear = e.target.value;
                          setUserData({ ...userData, education: newEducation });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        min="1950"
                        max="2030"
                        placeholder="Year"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Grade/CGPA</label>
                    <input
                      type="text"
                      value={edu.grade}
                      onChange={(e) => {
                        const newEducation = [...userData.education];
                        newEducation[index].grade = e.target.value;
                        setUserData({ ...userData, education: newEducation });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="e.g., 8.5/10 or 85%"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                setUserData({
                  ...userData,
                  education: [
                    ...userData.education,
                    { instituteName: '', degree: '', graduatingYear: '', grade: '' }
                  ]
                });
              }}
              className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-[#051024]/40 hover:text-[#051024] transition-colors"
            >
              + Add Another Education
            </button>
          </div>
        );

      case 'experience':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Work Experience</h3>
            
            {userData.experiences.map((exp, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-[#051024]">Experience {index + 1}</h4>
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newExperiences = userData.experiences.filter((_, i) => i !== index);
                        setUserData({ ...userData, experiences: newExperiences });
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
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                      <input
                        type="text"
                        value={exp.title}
                        onChange={(e) => {
                          const newExperiences = [...userData.experiences];
                          newExperiences[index].title = e.target.value;
                          setUserData({ ...userData, experiences: newExperiences });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        placeholder="e.g., Software Engineer"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => {
                          const newExperiences = [...userData.experiences];
                          newExperiences[index].company = e.target.value;
                          setUserData({ ...userData, experiences: newExperiences });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        placeholder="Company name"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        checked={exp.isCurrentRole}
                        onChange={(e) => {
                          const newExperiences = [...userData.experiences];
                          newExperiences[index].isCurrentRole = e.target.checked;
                          setUserData({ ...userData, experiences: newExperiences });
                        }}
                        className="h-4 w-4 text-[#051024] focus:ring-[#051024] border-gray-300 rounded"
                      />
                      <label className="ml-2 text-sm text-gray-700">
                        I am currently working in this role
                      </label>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                      <input
                        type="month"
                        value={exp.startDate}
                        onChange={(e) => {
                          const newExperiences = [...userData.experiences];
                          newExperiences[index].startDate = e.target.value;
                          setUserData({ ...userData, experiences: newExperiences });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      />
                    </div>
                    {!exp.isCurrentRole && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                        <input
                          type="month"
                          value={exp.endDate}
                          onChange={(e) => {
                            const newExperiences = [...userData.experiences];
                            newExperiences[index].endDate = e.target.value;
                            setUserData({ ...userData, experiences: newExperiences });
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      rows={3}
                      value={exp.description}
                      onChange={(e) => {
                        const newExperiences = [...userData.experiences];
                        newExperiences[index].description = e.target.value;
                        setUserData({ ...userData, experiences: newExperiences });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="Describe your responsibilities and achievements"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                setUserData({
                  ...userData,
                  experiences: [
                    ...userData.experiences,
                    { 
                      title: '', 
                      company: '', 
                      isCurrentRole: false, 
                      startDate: '', 
                      endDate: '',
                      description: ''
                    }
                  ]
                });
              }}
              className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-[#051024]/40 hover:text-[#051024] transition-colors"
            >
              + Add Another Experience
            </button>
          </div>
        );

      case 'skills':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Skills & Expertise</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Skill</label>
              <input
                type="text"
                value={userData.primarySkill}
                onChange={(e) => setUserData({ ...userData, primarySkill: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="e.g., JavaScript, Product Management, Digital Marketing"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Other Skills</label>
              {userData.otherSkills.map((skill, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => {
                      const newSkills = [...userData.otherSkills];
                      newSkills[index] = e.target.value;
                      setUserData({ ...userData, otherSkills: newSkills });
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                    placeholder="Enter a skill"
                  />
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newSkills = userData.otherSkills.filter((_, i) => i !== index);
                        setUserData({ ...userData, otherSkills: newSkills });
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
                  setUserData({
                    ...userData,
                    otherSkills: [...userData.otherSkills, '']
                  });
                }}
                className="text-sm text-[#051024] hover:text-[#051024]/80"
              >
                + Add Another Skill
              </button>
            </div>
          </div>
        );

      case 'social':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Social Profiles</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Profile</label>
              <input
                type="url"
                value={userData.linkedIn}
                onChange={(e) => setUserData({ ...userData, linkedIn: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Profile</label>
              <input
                type="url"
                value={userData.github}
                onChange={(e) => setUserData({ ...userData, github: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://github.com/yourusername"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio Website</label>
              <input
                type="url"
                value={userData.portfolio}
                onChange={(e) => setUserData({ ...userData, portfolio: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="https://yourportfolio.com"
              />
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Your Preferences</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Status</label>
              <select
                value={userData.status}
                onChange={(e) => setUserData({ ...userData, status: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
              >
                <option value="Ready to interview">Ready to interview</option>
                <option value="Open to offers">Open to offers</option>
                <option value="Closed to offers">Closed to offers</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What locations do you want to work in?
              </label>
              <input
                type="text"
                value={userData.workLocations.join(', ')}
                onChange={(e) => setUserData({ 
                  ...userData, 
                  workLocations: e.target.value.split(',').map(loc => loc.trim()) 
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="e.g., Mumbai, Bangalore, Delhi (separate with commas)"
              />
            </div>

            <div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={userData.remoteWork}
                  onChange={(e) => setUserData({ ...userData, remoteWork: e.target.checked })}
                  className="h-4 w-4 text-[#051024] focus:ring-[#051024] border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-gray-700">
                  I'm open to working remotely
                </label>
              </div>
            </div>
          </div>
        );

      case 'resume':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#051024]">Resume</h3>
            
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#051024]/40 transition-colors">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#051024] hover:text-[#051024]/80">
                    <span>Upload your resume</span>
                    <input type="file" className="sr-only" accept=".pdf,.doc,.docx" />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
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
            <span className="text-sm text-gray-600">Welcome, {userData.fullName.split(' ')[0]}</span>
            <button className="text-sm text-[#051024] hover:text-[#051024]/80">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#051024]">Complete Your Profile</h1>
          <p className="text-gray-600 mt-1">
            Fill in your details to help startups find you and increase your chances of matching.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="mb-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-3 flex items-center justify-center">
                  <User className="h-10 w-10 text-gray-400" />
                </div>
                <h2 className="font-semibold text-[#051024]">{userData.fullName}</h2>
                <p className="text-sm text-gray-600">{userData.email}</p>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => handleTabChange('about')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'about' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <User className="h-5 w-5 mr-2" />
                  <span>About</span>
                </button>
                <button
                  onClick={() => handleTabChange('education')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'education' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <GraduationCap className="h-5 w-5 mr-2" />
                  <span>Education</span>
                </button>
                <button
                  onClick={() => handleTabChange('experience')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'experience' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Briefcase className="h-5 w-5 mr-2" />
                  <span>Experience</span>
                </button>
                <button
                  onClick={() => handleTabChange('skills')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'skills' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Code className="h-5 w-5 mr-2" />
                  <span>Skills</span>
                </button>
                <button
                  onClick={() => handleTabChange('social')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'social' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Users className="h-5 w-5 mr-2" />
                  <span>Social Profiles</span>
                </button>
                <button
                  onClick={() => handleTabChange('preferences')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'preferences' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>Preferences</span>
                </button>
                <button
                  onClick={() => handleTabChange('resume')}
                  className={`w-full text-left px-3 py-2 rounded-md flex items-center ${
                    activeTab === 'resume' ? 'bg-[#051024]/10 text-[#051024]' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-2" />
                  <span>Resume</span>
                </button>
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

export default JobSeekerProfile;