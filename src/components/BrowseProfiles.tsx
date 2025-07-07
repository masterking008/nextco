import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import { 
  Search, 
  Filter, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  User,
  ArrowLeft,
  Bookmark
} from 'lucide-react';

const BrowseProfiles: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('best-match');
  const [bookmarkedProfiles, setBookmarkedProfiles] = useState<number[]>([]);
  const [notification, setNotification] = useState<{message: string, isVisible: boolean}>({message: '', isVisible: false});

  // Mock data for profiles
  const profiles = [
    {
      id: 1,
      name: 'Rahul Sharma',
      photo: '👨‍💻',
      title: 'Full Stack Developer',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      experience: '5+ years',
      education: 'B.Tech, Computer Science',
      location: 'Bangalore',
      availability: 'Immediate',
      bio: 'Experienced developer with a passion for building scalable web applications.'
    },
    {
      id: 2,
      name: 'Priya Patel',
      photo: '👩‍💼',
      title: 'Product Manager',
      skills: ['Product Strategy', 'UX Design', 'Agile', 'Data Analysis'],
      experience: '4+ years',
      education: 'MBA, Product Management',
      location: 'Mumbai',
      availability: '2 weeks',
      bio: 'Strategic product manager with experience in launching successful tech products.'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      photo: '👨‍🔧',
      title: 'DevOps Engineer',
      skills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'GCP'],
      experience: '3+ years',
      education: 'M.Tech, Cloud Computing',
      location: 'Pune',
      availability: 'Immediate',
      bio: 'DevOps specialist focused on building robust infrastructure and deployment pipelines.'
    },
    {
      id: 4,
      name: 'Neha Gupta',
      photo: '👩‍🎨',
      title: 'UI/UX Designer',
      skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
      experience: '4+ years',
      education: 'B.Des, Interaction Design',
      location: 'Delhi',
      availability: '1 month',
      bio: 'Creative designer with a focus on creating intuitive and engaging user experiences.'
    }
  ];

  const filteredProfiles = profiles.filter(profile =>
    profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    profile.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    profile.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleToggleBookmark = (profileId: number) => {
    if (bookmarkedProfiles.includes(profileId)) {
      setBookmarkedProfiles(bookmarkedProfiles.filter(id => id !== profileId));
      setNotification({message: 'Removed from bookmarks', isVisible: true});
    } else {
      setBookmarkedProfiles([...bookmarkedProfiles, profileId]);
      setNotification({message: 'Added to bookmarks', isVisible: true});
    }
    setTimeout(() => setNotification({message: '', isVisible: false}), 3000);
  };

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
          <div className="flex justify-between items-center mb-4">
            <Link
              to="/companies"
              className="inline-flex items-center text-gray-600 hover:text-[#051024]"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Companies
            </Link>
            <Link
              to="/bookmarks"
              className="inline-flex items-center text-[#051024] hover:text-[#051024]/80"
            >
              <Bookmark className="h-5 w-5 mr-2" />
              View Bookmarks
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-[#051024] mb-2">Browse Talent Profiles</h1>
          <p className="text-gray-600">
            Find the perfect co-founder for your startup
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-[#F5F5F7] rounded-xl shadow-sm p-6 mb-8 border border-[#051024]/10">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, role, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-[#051024]/20 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024] bg-white"
              >
                <option value="best-match">Best Match</option>
                <option value="experience-high">Most Experience</option>
                <option value="availability">Availability</option>
                <option value="location">Location</option>
              </select>
              <button className="flex items-center px-4 py-3 border border-[#051024]/20 rounded-lg hover:bg-[#F5F5F7] bg-white">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </button>
            </div>
          </div>
        </div>

        {/* Profiles List */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#051024] mb-2">
            {filteredProfiles.length} Talent Profiles
          </h2>
          <p className="text-gray-600">
            {searchTerm ? `Results for "${searchTerm}"` : 'All available profiles'}
          </p>
        </div>

        <div className="space-y-6">
          {filteredProfiles.map((profile) => (
            <div key={profile.id} className="bg-[#F5F5F7] rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-[#051024]/10">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-start">
                  <div className="text-3xl mr-4 bg-white h-16 w-16 rounded-full flex items-center justify-center">
                    {profile.photo}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#051024] mb-1">{profile.name}</h3>
                    <p className="text-[#051024]/70 mb-2">{profile.title}</p>
                    <div className="flex items-center text-sm text-[#051024]/60 space-x-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {profile.location}
                      </div>
                      <div className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-1" />
                        {profile.experience}
                      </div>
                      <div className="flex items-center">
                        <GraduationCap className="h-4 w-4 mr-1" />
                        {profile.education}
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleToggleBookmark(profile.id)}
                  className={`p-2 ${bookmarkedProfiles.includes(profile.id) ? 'text-[#051024]' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Bookmark className="h-5 w-5" fill={bookmarkedProfiles.includes(profile.id) ? '#051024' : 'none'} />
                </button>
              </div>

              <p className="text-[#051024]/70 mb-4">{profile.bio}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {profile.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white text-[#051024] text-sm rounded-full border border-[#051024]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center text-sm text-[#051024]/70">
                    <User className="h-4 w-4 mr-1" />
                    <span className="font-medium">Available: {profile.availability}</span>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleToggleBookmark(profile.id)}
                    className="px-4 py-2 border border-[#051024] text-[#051024] rounded-lg hover:bg-white transition-colors flex items-center"
                  >
                    {bookmarkedProfiles.includes(profile.id) ? 'Saved' : 'Save'}
                    <Bookmark className="h-4 w-4 ml-2" fill={bookmarkedProfiles.includes(profile.id) ? '#051024' : 'none'} />
                  </button>
                  <Link
                    to={`/profile/${profile.id}`}
                    className="px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-6 py-3 border border-[#051024]/20 text-[#051024] rounded-lg hover:bg-[#F5F5F7] transition-colors bg-white">
            Load More Profiles
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrowseProfiles;