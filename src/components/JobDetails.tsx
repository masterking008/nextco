import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navigation from './Navigation';
import { 
  ArrowLeft, 
  MapPin, 
  Building2, 
  Clock, 
  DollarSign, 
  Users, 
  Bookmark, 
  Calendar,
  MessageCircle,
  Share2,
  CheckCircle,
  Briefcase,
  Globe,
  Award
} from 'lucide-react';

// Mock job data
const jobsData = [
  {
    id: '1',
    title: 'Co-Founder & CTO',
    company: 'TechFlow',
    logo: '🚀',
    location: 'Bangalore',
    type: 'Full-time',
    equity: '10-15%',
    salary: '₹15-25 LPA',
    skills: ['React', 'Node.js', 'AWS', 'Team Leadership', 'System Architecture', 'DevOps'],
    description: 'Lead our technical vision and build a world-class engineering team.',
    postedDate: '2023-11-15',
    applicants: 12,
    aboutCompany: 'TechFlow is an AI-powered workflow automation platform helping businesses streamline their operations. Founded in 2022, we\'ve raised $2M in seed funding and are growing rapidly with clients across India and Southeast Asia.',
    responsibilities: [
      'Lead the technical strategy and architecture of our platform',
      'Build and manage a high-performing engineering team',
      'Work closely with the CEO to define product roadmap',
      'Implement best practices for software development and deployment',
      'Make key technology decisions and evaluate new technologies'
    ],
    requirements: [
      'Proven experience as a technical leader or CTO in a startup environment',
      'Strong programming skills with experience in modern web technologies',
      'Experience with cloud infrastructure (AWS/GCP/Azure)',
      'Understanding of AI/ML concepts and applications',
      'Excellent communication and leadership skills'
    ],
    benefits: [
      'Competitive equity package (10-15%)',
      'Flexible work arrangements',
      'Health insurance coverage',
      'Regular team retreats',
      'Learning and development budget'
    ],
    companySize: '15-50 employees',
    fundingStage: 'Seed',
    industry: 'SaaS / AI',
    companyWebsite: 'https://techflow.ai',
    founderInfo: {
      name: 'Arjun Mehta',
      title: 'CEO & Founder',
      bio: 'Serial entrepreneur with previous exits in the SaaS space. IIT Delhi and Stanford MBA graduate.',
      linkedin: 'https://linkedin.com/in/arjunmehta'
    }
  },
  {
    id: '2',
    title: 'Co-Founder & CMO',
    company: 'GreenTech',
    logo: '🌱',
    location: 'Delhi',
    type: 'Full-time',
    equity: '8-15%',
    salary: '₹10-18 LPA',
    skills: ['Digital Marketing', 'Brand Strategy', 'B2B Sales', 'Content Marketing', 'Growth Hacking'],
    description: 'Drive our marketing strategy and build brand awareness for our renewable energy solutions.',
    postedDate: '2023-11-10',
    applicants: 15,
    aboutCompany: 'GreenTech is revolutionizing how businesses access and implement renewable energy solutions. Our platform makes it easy for companies to transition to sustainable energy sources, reducing both costs and carbon footprint.',
    responsibilities: [
      'Develop and execute comprehensive marketing strategies',
      'Build and lead the marketing team',
      'Establish the brand voice and positioning',
      'Drive customer acquisition and retention',
      'Manage marketing budget and ROI analysis'
    ],
    requirements: [
      'Proven experience in marketing leadership roles',
      'Strong understanding of B2B marketing strategies',
      'Experience in sustainability or cleantech sector preferred',
      'Excellent communication and storytelling abilities',
      'Data-driven approach to marketing'
    ],
    benefits: [
      'Significant equity stake (8-15%)',
      'Remote-friendly work environment',
      'Comprehensive health benefits',
      'Professional development opportunities',
      'Make a positive environmental impact'
    ],
    companySize: '5-15 employees',
    fundingStage: 'Pre-seed',
    industry: 'CleanTech / Sustainability',
    companyWebsite: 'https://greentech.co.in',
    founderInfo: {
      name: 'Neha Singh',
      title: 'CEO & Founder',
      bio: 'Environmental engineer turned entrepreneur. Previously led sustainability initiatives at major corporations.',
      linkedin: 'https://linkedin.com/in/nehasingh'
    }
  }
];

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<any>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [notification, setNotification] = useState<{message: string, isVisible: boolean}>({message: '', isVisible: false});
  const [showApplyForm, setShowApplyForm] = useState(false);

  useEffect(() => {
    // In a real app, this would be an API call
    const foundJob = jobsData.find(j => j.id === id);
    setJob(foundJob);
  }, [id]);

  const handleToggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    setNotification({
      message: !isBookmarked ? 'Added to bookmarks' : 'Removed from bookmarks',
      isVisible: true
    });
    setTimeout(() => setNotification({message: '', isVisible: false}), 3000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-[#FEFEFF]">
        <Navigation variant="cofounders" />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-[#051024]">Job not found</h2>
          <p className="mt-2 text-gray-600">The job you're looking for doesn't exist or has been removed.</p>
          <Link to="/find-jobs" className="mt-4 inline-block px-4 py-2 bg-[#051024] text-white rounded-lg">
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FEFEFF] relative">
      <Navigation variant="cofounders" />
      
      {/* Notification */}
      {notification.isVisible && (
        <div className="fixed bottom-6 right-6 bg-[#051024] text-white px-4 py-3 rounded-lg shadow-lg flex items-center animate-fade-in-up">
          <Bookmark className="h-5 w-5 mr-2" />
          {notification.message}
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/find-jobs"
            className="inline-flex items-center text-gray-600 hover:text-[#051024] mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Jobs
          </Link>
        </div>

        {/* Job Header */}
        <div className="bg-[#F5F5F7] rounded-xl shadow-sm p-8 mb-8 border border-[#051024]/10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-white h-24 w-24 rounded-xl flex items-center justify-center text-5xl">
              {job.logo}
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-[#051024]">{job.title}</h1>
                  <p className="text-xl text-[#051024]/70 mt-1">{job.company}</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleToggleBookmark}
                    className={`px-4 py-2 border border-[#051024] rounded-lg flex items-center ${
                      isBookmarked ? 'bg-[#051024] text-white' : 'text-[#051024] hover:bg-white'
                    } transition-colors`}
                  >
                    <Bookmark className="h-5 w-5 mr-2" fill={isBookmarked ? 'white' : 'none'} />
                    {isBookmarked ? 'Saved' : 'Save Job'}
                  </button>
                  <button 
                    onClick={() => setShowApplyForm(true)}
                    className="px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors flex items-center"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Apply Now
                  </button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-6 mt-4">
                <div className="flex items-center text-[#051024]/70">
                  <MapPin className="h-5 w-5 mr-2" />
                  {job.location}
                </div>
                <div className="flex items-center text-[#051024]/70">
                  <Clock className="h-5 w-5 mr-2" />
                  {job.type}
                </div>
                <div className="flex items-center text-[#051024]/70">
                  <DollarSign className="h-5 w-5 mr-2" />
                  {job.salary}
                </div>
                <div className="flex items-center text-[#051024]/70">
                  <Building2 className="h-5 w-5 mr-2" />
                  {job.equity} equity
                </div>
                <div className="flex items-center text-[#051024]/70">
                  <Calendar className="h-5 w-5 mr-2" />
                  Posted {formatDate(job.postedDate)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Job Details */}
          <div className="md:col-span-2 space-y-8">
            {/* Job Description */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Job Description</h2>
              <p className="text-[#051024]/70 mb-6">{job.description}</p>
              
              <h3 className="text-lg font-medium text-[#051024] mb-3">Key Responsibilities</h3>
              <ul className="space-y-2 mb-6">
                {job.responsibilities.map((item: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-[#051024] mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-[#051024]/70">{item}</span>
                  </li>
                ))}
              </ul>
              
              <h3 className="text-lg font-medium text-[#051024] mb-3">Requirements</h3>
              <ul className="space-y-2 mb-6">
                {job.requirements.map((item: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-[#051024] mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-[#051024]/70">{item}</span>
                  </li>
                ))}
              </ul>
              
              <h3 className="text-lg font-medium text-[#051024] mb-3">Benefits</h3>
              <ul className="space-y-2">
                {job.benefits.map((item: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-[#051024] mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-[#051024]/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#F5F5F7] text-[#051024] text-sm rounded-full border border-[#051024]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* About Company */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">About {job.company}</h2>
              <p className="text-[#051024]/70 mb-6">{job.aboutCompany}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-[#051024]/60 mb-1">Industry</h3>
                  <p className="text-[#051024]">{job.industry}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#051024]/60 mb-1">Company Size</h3>
                  <p className="text-[#051024]">{job.companySize}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#051024]/60 mb-1">Funding Stage</h3>
                  <p className="text-[#051024]">{job.fundingStage}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#051024]/60 mb-1">Website</h3>
                  <a 
                    href={job.companyWebsite} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#051024] hover:underline"
                  >
                    {job.companyWebsite.replace('https://', '')}
                  </a>
                </div>
              </div>
            </div>

            {/* Founder Info */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Meet the Founder</h2>
              <div className="flex items-start gap-4">
                <div className="bg-[#F5F5F7] h-16 w-16 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <h3 className="font-medium text-[#051024]">{job.founderInfo.name}</h3>
                  <p className="text-[#051024]/70 text-sm">{job.founderInfo.title}</p>
                  <p className="text-[#051024]/70 mt-2">{job.founderInfo.bio}</p>
                  {job.founderInfo.linkedin && (
                    <a 
                      href={job.founderInfo.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#051024] hover:underline text-sm mt-2 inline-block"
                    >
                      View LinkedIn Profile
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Apply and Info */}
          <div className="space-y-8">
            {/* Apply Now */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Apply for this Role</h2>
              
              {showApplyForm ? (
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="Your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      placeholder="Your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Resume</label>
                    <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <input type="file" className="hidden" id="resume" />
                      <label htmlFor="resume" className="cursor-pointer text-[#051024] hover:text-[#051024]/80">
                        Upload Resume (PDF, DOC)
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter</label>
                    <textarea 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                      rows={4}
                      placeholder="Why are you interested in this role?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors"
                  >
                    Submit Application
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <p className="text-[#051024]/70">
                    Ready to join {job.company} as a {job.title}? Apply now to connect with the founding team.
                  </p>
                  <button 
                    onClick={() => setShowApplyForm(true)}
                    className="w-full px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors flex items-center justify-center"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Apply Now
                  </button>
                </div>
              )}
            </div>

            {/* Job Overview */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Job Overview</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Briefcase className="h-5 w-5 text-[#051024] mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-[#051024]/60">Job Type</h3>
                    <p className="text-[#051024]">{job.type}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-[#051024] mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-[#051024]/60">Location</h3>
                    <p className="text-[#051024]">{job.location}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <DollarSign className="h-5 w-5 text-[#051024] mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-[#051024]/60">Salary</h3>
                    <p className="text-[#051024]">{job.salary}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Building2 className="h-5 w-5 text-[#051024] mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-[#051024]/60">Equity</h3>
                    <p className="text-[#051024]">{job.equity}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="h-5 w-5 text-[#051024] mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-[#051024]/60">Applicants</h3>
                    <p className="text-[#051024]">{job.applicants} applied</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Calendar className="h-5 w-5 text-[#051024] mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-[#051024]/60">Posted On</h3>
                    <p className="text-[#051024]">{formatDate(job.postedDate)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Actions</h2>
              <div className="space-y-3">
                <button 
                  onClick={handleToggleBookmark}
                  className={`w-full px-4 py-2 border border-[#051024] rounded-lg flex items-center justify-center ${
                    isBookmarked ? 'bg-[#051024] text-white' : 'text-[#051024] hover:bg-[#F5F5F7]'
                  } transition-colors`}
                >
                  <Bookmark className="h-5 w-5 mr-2" fill={isBookmarked ? 'white' : 'none'} />
                  {isBookmarked ? 'Saved' : 'Save Job'}
                </button>
                <button className="w-full px-4 py-2 border border-[#051024]/20 text-[#051024]/70 rounded-lg hover:bg-[#F5F5F7] transition-colors flex items-center justify-center">
                  <Share2 className="h-5 w-5 mr-2" />
                  Share Job
                </button>
                <a 
                  href={job.companyWebsite} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full px-4 py-2 border border-[#051024]/20 text-[#051024]/70 rounded-lg hover:bg-[#F5F5F7] transition-colors flex items-center justify-center"
                >
                  <Globe className="h-5 w-5 mr-2" />
                  Visit Website
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;