import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Upload, 
  Check,
  ArrowRight,
  ArrowLeft,
  Users,
  GraduationCap,
  Briefcase,
  Code,
  FileText
} from 'lucide-react';

const JobSeekerRegistration: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Stage 1: Email Verification
    email: '',
    otp: '',
    
    // Stage 2: Profile
    firstName: '',
    lastName: '',
    contactNumber: '',
    gender: '',
    birthDate: '',
    state: '',
    city: '',
    introduction: '',
    profilePhoto: null,
    
    // Stage 3: Education
    isIITAlum: false,
    alumniEmail: '',
    instituteName: '',
    degree: '',
    graduatingYear: '',
    grade: '',
    
    // Stage 4: Experience
    experiences: [{
      title: '',
      company: '',
      isCurrentRole: false,
      startDate: '',
      endDate: '',
      locationType: 'On-site',
      location: ''
    }],
    
    // Stage 5: Skills
    primarySkill: '',
    otherSkills: [''],
    
    // Stage 6: Social Profiles
    linkedIn: '',
    github: '',
    portfolio: '',
    
    // Stage 7: Preferences
    status: 'Ready to interview',
    responsibilityAreas: [],
    workLocations: [],
    remoteWork: false,
    
    // Stage 8: Resume
    resume: null
  });

  const steps = [
    { number: 1, title: 'Email Verification', icon: <Mail className="h-5 w-5" /> },
    { number: 2, title: 'Profile', icon: <User className="h-5 w-5" /> },
    { number: 3, title: 'Education', icon: <GraduationCap className="h-5 w-5" /> },
    { number: 4, title: 'Experience', icon: <Briefcase className="h-5 w-5" /> },
    { number: 5, title: 'Skills', icon: <Code className="h-5 w-5" /> },
    { number: 6, title: 'Social Profiles', icon: <Users className="h-5 w-5" /> },
    { number: 7, title: 'Preferences', icon: <MapPin className="h-5 w-5" /> },
    { number: 8, title: 'Resume', icon: <FileText className="h-5 w-5" /> }
  ];

  const responsibilityOptions = [
    'Product', 'Engineering', 'Design', 'Sales', 'Marketing', 'Operations', 
    'Business Development', 'Finance', 'HR', 'Customer Success'
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experiences: [...formData.experiences, {
        title: '',
        company: '',
        isCurrentRole: false,
        startDate: '',
        endDate: '',
        locationType: 'On-site',
        location: ''
      }]
    });
  };

  const addSkill = () => {
    setFormData({
      ...formData,
      otherSkills: [...formData.otherSkills, '']
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Verify Your Email</h2>
              <p className="text-gray-600">We'll send you a verification code to confirm your email address</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                />
                <button className="mt-2 text-sm text-primary-600 hover:text-primary-700">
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
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Build Your Profile</h2>
              <p className="text-gray-600">Tell us about yourself to help startups find you</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
                <select
                  required
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Birth Date *</label>
              <input
                type="date"
                required
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Short Introduction *</label>
              <textarea
                required
                rows={4}
                value={formData.introduction}
                onChange={(e) => setFormData({ ...formData, introduction: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Tell us about yourself in a few sentences..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Profile Photo *</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-400 transition-colors">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Education Details</h2>
              <p className="text-gray-600">Share your educational background</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isIITAlum}
                  onChange={(e) => setFormData({ ...formData, isIITAlum: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm font-medium text-[#051024]">
                  I am an IIT Alumni
                </label>
              </div>
              {formData.isIITAlum && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Alumni Email</label>
                  <input
                    type="email"
                    value={formData.alumniEmail}
                    onChange={(e) => setFormData({ ...formData, alumniEmail: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter your IIT alumni email"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Institute Name *</label>
              <input
                type="text"
                required
                value={formData.instituteName}
                onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Degree *</label>
                <input
                  type="text"
                  required
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g., B.Tech Computer Science"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Graduating Year *</label>
                <input
                  type="number"
                  required
                  value={formData.graduatingYear}
                  onChange={(e) => setFormData({ ...formData, graduatingYear: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  min="1950"
                  max="2030"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Grade/CGPA</label>
              <input
                type="text"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g., 8.5/10 or 85%"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Work Experience</h2>
              <p className="text-gray-600">Share your professional experience</p>
            </div>

            {formData.experiences.map((experience, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-[#051024]">Experience {index + 1}</h3>
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newExperiences = formData.experiences.filter((_, i) => i !== index);
                        setFormData({ ...formData, experiences: newExperiences });
                      }}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
                    <input
                      type="text"
                      required
                      value={experience.title}
                      onChange={(e) => {
                        const newExperiences = [...formData.experiences];
                        newExperiences[index].title = e.target.value;
                        setFormData({ ...formData, experiences: newExperiences });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="e.g., Software Engineer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                    <input
                      type="text"
                      required
                      value={experience.company}
                      onChange={(e) => {
                        const newExperiences = [...formData.experiences];
                        newExperiences[index].company = e.target.value;
                        setFormData({ ...formData, experiences: newExperiences });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={experience.isCurrentRole}
                      onChange={(e) => {
                        const newExperiences = [...formData.experiences];
                        newExperiences[index].isCurrentRole = e.target.checked;
                        setFormData({ ...formData, experiences: newExperiences });
                      }}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 text-sm text-[#051024]">
                      I am currently working in this role
                    </label>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                    <input
                      type="month"
                      required
                      value={experience.startDate}
                      onChange={(e) => {
                        const newExperiences = [...formData.experiences];
                        newExperiences[index].startDate = e.target.value;
                        setFormData({ ...formData, experiences: newExperiences });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  {!experience.isCurrentRole && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">End Date *</label>
                      <input
                        type="month"
                        required
                        value={experience.endDate}
                        onChange={(e) => {
                          const newExperiences = [...formData.experiences];
                          newExperiences[index].endDate = e.target.value;
                          setFormData({ ...formData, experiences: newExperiences });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location Type</label>
                    <select
                      value={experience.locationType}
                      onChange={(e) => {
                        const newExperiences = [...formData.experiences];
                        newExperiences[index].locationType = e.target.value;
                        setFormData({ ...formData, experiences: newExperiences });
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="On-site">On-site</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                  {(experience.locationType === 'On-site' || experience.locationType === 'Hybrid') && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        value={experience.location}
                        onChange={(e) => {
                          const newExperiences = [...formData.experiences];
                          newExperiences[index].location = e.target.value;
                          setFormData({ ...formData, experiences: newExperiences });
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="e.g., Mumbai, India"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}

            <button
              onClick={addExperience}
              className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-400 hover:text-primary-600 transition-colors"
            >
              + Add Another Experience
            </button>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Your Skills</h2>
              <p className="text-gray-600">What are you best at?</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Skill *</label>
              <input
                type="text"
                required
                value={formData.primarySkill}
                onChange={(e) => setFormData({ ...formData, primarySkill: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g., JavaScript, Product Management, Digital Marketing"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Other Skills</label>
              {formData.otherSkills.map((skill, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => {
                      const newSkills = [...formData.otherSkills];
                      newSkills[index] = e.target.value;
                      setFormData({ ...formData, otherSkills: newSkills });
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter a skill"
                  />
                  {index > 0 && (
                    <button
                      onClick={() => {
                        const newSkills = formData.otherSkills.filter((_, i) => i !== index);
                        setFormData({ ...formData, otherSkills: newSkills });
                      }}
                      className="px-3 py-2 text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addSkill}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                + Add Another Skill
              </button>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Social Profiles</h2>
              <p className="text-gray-600">Help us showcase your work and professional presence</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Profile</label>
              <input
                type="url"
                value={formData.linkedIn}
                onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Profile</label>
              <input
                type="url"
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://github.com/yourusername"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio Website</label>
              <input
                type="url"
                value={formData.portfolio}
                onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://yourportfolio.com"
              />
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Your Preferences</h2>
              <p className="text-gray-600">Let us know what you're looking for</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Status *</label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="Ready to interview">Ready to interview</option>
                <option value="Open to offers">Open to offers</option>
                <option value="Closed to offers">Closed to offers</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Which areas of startup are you willing to take responsibility for? *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                {responsibilityOptions.map((option) => (
                  <div key={option} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.responsibilityAreas.includes(option)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            responsibilityAreas: [...formData.responsibilityAreas, option]
                          });
                        } else {
                          setFormData({
                            ...formData,
                            responsibilityAreas: formData.responsibilityAreas.filter(area => area !== option)
                          });
                        }
                      }}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 text-sm text-[#051024]">{option}</label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What locations do you want to work in? *
              </label>
              <input
                type="text"
                required
                value={formData.workLocations.join(', ')}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  workLocations: e.target.value.split(',').map(loc => loc.trim()) 
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g., Mumbai, Bangalore, Delhi (separate with commas)"
              />
            </div>

            <div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.remoteWork}
                  onChange={(e) => setFormData({ ...formData, remoteWork: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-[#051024]">
                  I'm open to working remotely
                </label>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#051024] mb-2">Upload Your Resume</h2>
              <p className="text-gray-600">Upload your latest resume to complete your profile</p>
            </div>

            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-400 transition-colors">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500">
                    <span>Upload your resume</span>
                    <input type="file" className="sr-only" accept=".pdf,.doc,.docx" />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
              </div>
            </div>

            <div className="text-center">
              <button className="text-sm text-gray-600 hover:text-gray-700">
                Skip for now - I'll upload later
              </button>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center">
                <Check className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-sm text-green-800">
                  You're almost done! Complete your profile to start connecting with startups.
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
      <div className="max-w-4xl mx-auto">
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
            <h1 className="text-sm text-[#051024]/70 font-medium">Become a Co-Founder</h1>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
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
                  <div className={`w-full h-1 mx-2 ${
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
              disabled={currentStep === steps.length}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === steps.length
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              {currentStep === steps.length ? 'Complete Registration' : 'Next'}
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSeekerRegistration;