import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navigation from './Navigation';
import { 
  ArrowLeft, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Phone, 
  Globe, 
  Bookmark, 
  Calendar,
  MessageCircle,
  Download,
  Share2,
  CheckCircle
} from 'lucide-react';

// Mock profile data
const profilesData = [
  {
    id: '1',
    name: 'Rahul Sharma',
    photo: '👨‍💻',
    title: 'Full Stack Developer',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'TypeScript', 'GraphQL'],
    experience: '5+ years',
    education: 'B.Tech, Computer Science',
    location: 'Bangalore',
    availability: 'Open to offers',
    bio: 'Experienced developer with a passion for building scalable web applications. I have worked with startups and large enterprises to deliver high-quality software solutions.',
    workHistory: [
      {
        company: 'TechSolutions Inc.',
        role: 'Senior Developer',
        duration: 'Jan 2020 - Present',
        description: 'Leading development of cloud-based SaaS products.'
      },
      {
        company: 'WebApps Ltd.',
        role: 'Full Stack Developer',
        duration: 'Mar 2018 - Dec 2019',
        description: 'Developed and maintained e-commerce applications.'
      }
    ],
    educationHistory: [
      {
        institution: 'IIT Delhi',
        degree: 'B.Tech in Computer Science',
        year: '2018',
        description: 'Specialized in software engineering and distributed systems.'
      }
    ],
    projects: [
      {
        name: 'E-commerce Platform',
        description: 'Built a scalable e-commerce platform using MERN stack.',
        link: 'https://github.com/rahulsharma/ecommerce'
      },
      {
        name: 'Task Management App',
        description: 'Developed a real-time task management application with React and Firebase.',
        link: 'https://github.com/rahulsharma/taskmanager'
      }
    ],
    interests: ['Open Source', 'AI/ML', 'Cloud Computing', 'Mobile Development'],
    languages: ['English (Fluent)', 'Hindi (Native)'],
    socialLinks: {
      linkedin: 'https://linkedin.com/in/rahulsharma',
      github: 'https://github.com/rahulsharma',
      website: 'https://rahulsharma.dev'
    }
  },
  {
    id: '2',
    name: 'Priya Patel',
    photo: '👩‍💼',
    title: 'Product Manager',
    skills: ['Product Strategy', 'UX Design', 'Agile', 'Data Analysis', 'Market Research', 'User Testing'],
    experience: '4+ years',
    education: 'MBA, Product Management',
    location: 'Mumbai',
    availability: '2 weeks',
    bio: 'Strategic product manager with experience in launching successful tech products. I specialize in user-centric design and data-driven decision making.',
    workHistory: [
      {
        company: 'InnovateTech',
        role: 'Senior Product Manager',
        duration: 'Jun 2021 - Present',
        description: 'Leading product strategy for fintech solutions.'
      },
      {
        company: 'ProductLabs',
        role: 'Product Manager',
        duration: 'Aug 2019 - May 2021',
        description: 'Managed product lifecycle for mobile applications.'
      }
    ],
    educationHistory: [
      {
        institution: 'IIM Bangalore',
        degree: 'MBA in Product Management',
        year: '2019',
        description: 'Focused on technology product management and innovation.'
      },
      {
        institution: 'Delhi University',
        degree: 'B.Tech in Information Technology',
        year: '2017',
        description: 'Graduated with honors.'
      }
    ],
    projects: [
      {
        name: 'FinTech Mobile App',
        description: 'Led the development and launch of a mobile banking application.',
        link: 'https://innovatetech.com/fintech-app'
      }
    ],
    interests: ['Product Design', 'FinTech', 'UX Research', 'Entrepreneurship'],
    languages: ['English (Fluent)', 'Hindi (Native)', 'Gujarati (Native)'],
    socialLinks: {
      linkedin: 'https://linkedin.com/in/priyapatel',
      twitter: 'https://twitter.com/priyapatel',
      website: 'https://priyapatel.com'
    }
  }
];

const ProfileDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [profile, setProfile] = useState<any>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [notification, setNotification] = useState<{message: string, isVisible: boolean}>({message: '', isVisible: false});

  useEffect(() => {
    // In a real app, this would be an API call
    const foundProfile = profilesData.find(p => p.id === id);
    setProfile(foundProfile);
  }, [id]);

  const handleToggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    setNotification({
      message: !isBookmarked ? 'Added to bookmarks' : 'Removed from bookmarks',
      isVisible: true
    });
    setTimeout(() => setNotification({message: '', isVisible: false}), 3000);
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#FEFEFF]">
        <Navigation variant="companies" />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-[#051024]">Profile not found</h2>
          <p className="mt-2 text-gray-600">The profile you're looking for doesn't exist or has been removed.</p>
          <Link to="/browse-profiles" className="mt-4 inline-block px-4 py-2 bg-[#051024] text-white rounded-lg">
            Browse Profiles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FEFEFF] relative">
      <Navigation variant="companies" />
      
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
            to="/browse-profiles"
            className="inline-flex items-center text-gray-600 hover:text-[#051024] mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Profiles
          </Link>
        </div>

        {/* Profile Header */}
        <div className="bg-[#F5F5F7] rounded-xl shadow-sm p-8 mb-8 border border-[#051024]/10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-white h-32 w-32 rounded-full flex items-center justify-center text-6xl">
              {profile.photo}
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-[#051024]">{profile.name}</h1>


                    <p className="text-xl text-[#051024]/70 flex items-center mt-1">{profile.title} <div className="mx-3">
                      •</div>{profile.experience}</p>

                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleToggleBookmark}
                    className={`px-4 py-2 border border-[#051024] rounded-lg flex items-center ${
                      isBookmarked ? 'bg-[#051024] text-white' : 'text-[#051024] hover:bg-white'
                    } transition-colors`}
                  >
                    <Bookmark className="h-5 w-5 mr-2" fill={isBookmarked ? 'white' : 'none'} />
                    {isBookmarked ? 'Saved' : 'Save Profile'}
                  </button>
                  <button className="px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Contact
                  </button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-6 mt-4">
                <div className="flex items-center text-[#051024]/70">
                  <MapPin className="h-5 w-5 mr-2" />
                  {profile.location}
                </div>
    
                <div className="flex items-center text-[#051024]/70">
                  <GraduationCap className="h-5 w-5 mr-2" />
                  {profile.education}
                </div>
                <div className="flex items-center text-[#051024]/70">
                  <Calendar className="h-5 w-5 mr-2" />
                  Available: {profile.availability}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">About</h2>
              <p className="text-[#051024]/70">{profile.bio}</p>
            </div>

            {/* Work Experience */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Work Experience</h2>
              <div className="space-y-6">
                {profile.workHistory.map((work: any, index: number) => (
                  <div key={index} className="border-l-2 border-[#051024]/20 pl-4">
                    <h3 className="font-semibold text-[#051024]">{work.role}</h3>
                    <p className="text-[#051024]/70">{work.company}</p>
                    <p className="text-sm text-[#051024]/60 mt-1">{work.duration}</p>
                    <p className="mt-2 text-[#051024]/70">{work.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Education</h2>
              <div className="space-y-6">
                {profile.educationHistory.map((edu: any, index: number) => (
                  <div key={index} className="border-l-2 border-[#051024]/20 pl-4">
                    <h3 className="font-semibold text-[#051024]">{edu.degree}</h3>
                    <p className="text-[#051024]/70">{edu.institution}</p>
                    <p className="text-sm text-[#051024]/60 mt-1">Graduated {edu.year}</p>
                    <p className="mt-2 text-[#051024]/70">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Skills */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#F5F5F7] text-[#051024] text-sm rounded-full border border-[#051024]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>


            {/* Social Links */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Connect</h2>
              <div className="space-y-3">
                {profile.socialLinks.linkedin && (
                  <a 
                    href={profile.socialLinks.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-[#051024]/70 hover:text-[#051024]"
                  >
                    <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    LinkedIn
                  </a>
                )}
                {profile.socialLinks.github && (
                  <a 
                    href={profile.socialLinks.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-[#051024]/70 hover:text-[#051024]"
                  >
                    <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                )}
                {profile.socialLinks.website && (
                  <a 
                    href={profile.socialLinks.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-[#051024]/70 hover:text-[#051024]"
                  >
                    <Globe className="h-5 w-5 mr-2" />
                    Personal Website
                  </a>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-[#051024]/10">
              <h2 className="text-xl font-semibold text-[#051024] mb-4">Actions</h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Contact {profile.name.split(' ')[0]}
                </button>
                <button className="w-full px-4 py-2 border border-[#051024] text-[#051024] rounded-lg hover:bg-[#F5F5F7] transition-colors flex items-center justify-center">
                  <Download className="h-5 w-5 mr-2" />
                  Download Resume
                </button>
                <button className="w-full px-4 py-2 border border-[#051024]/20 text-[#051024]/70 rounded-lg hover:bg-[#F5F5F7] transition-colors flex items-center justify-center">
                  <Share2 className="h-5 w-5 mr-2" />
                  Share Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;