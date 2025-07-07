import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import { 
  Search, 
  Filter, 
  MapPin, 
  Building2, 
  Clock, 
  DollarSign, 
  Users,
  Star,
  ArrowLeft,
  Bookmark,
  ExternalLink
} from 'lucide-react';

const FindJobs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('best-match');
  const [selectedSector, setSelectedSector] = useState('all');
  const [bookmarkedJobs, setBookmarkedJobs] = useState<number[]>([]);
  const [notification, setNotification] = useState<{message: string, isVisible: boolean}>({message: '', isVisible: false});

  const sectors = [
    { id: 'all', name: 'All Sectors', count: 450 },
    { id: 'technology', name: 'Technology', count: 150 },
    { id: 'healthcare', name: 'Healthcare', count: 80 },
    { id: 'fintech', name: 'Fintech', count: 120 },
    { id: 'ecommerce', name: 'E-commerce', count: 90 },
    { id: 'education', name: 'Education', count: 60 },
    { id: 'sustainability', name: 'Sustainability', count: 70 }
  ];

  const trendingStartups = [
    {
      id: 1,
      name: 'TechFlow',
      logo: '🚀',
      sector: 'Technology',
      location: 'Bangalore',
      employees: '15-50',
      description: 'AI-powered workflow automation platform',
      openRoles: 3,
      equity: '5-15%',
      rating: 4.8
    },
    {
      id: 2,
      name: 'HealthPlus',
      logo: '❤️',
      sector: 'Healthcare',
      location: 'Mumbai',
      employees: '10-25',
      description: 'Digital health platform for rural areas',
      openRoles: 2,
      equity: '8-20%',
      rating: 4.9
    },
    {
      id: 3,
      name: 'GreenTech',
      logo: '🌱',
      sector: 'Sustainability',
      location: 'Delhi',
      employees: '5-15',
      description: 'Renewable energy solutions for businesses',
      openRoles: 4,
      equity: '10-25%',
      rating: 4.7
    },
    {
      id: 4,
      name: 'FinanceFlow',
      logo: '💰',
      sector: 'Fintech',
      location: 'Pune',
      employees: '20-50',
      description: 'SME lending and financial services',
      openRoles: 2,
      equity: '3-12%',
      rating: 4.6
    }
  ];

  const jobListings = [
    {
      id: 1,
      title: 'Co-Founder & CTO',
      startups: 'TechFlow',
      logo: '🚀',
      location: 'Bangalore',
      type: 'Full-time',
      equity: '10-15%',
      salary: '₹15-25 LPA',
      skills: ['React', 'Node.js', 'AWS', 'Team Leadership'],
      description: 'Lead our technical vision and build a world-class engineering team.',
      postedDate: '2 days ago',
      applicants: 12
    },
    {
      id: 2,
      title: 'Co-Founder & CPO',
      startups: 'HealthPlus',
      logo: '❤️',
      location: 'Mumbai',
      type: 'Full-time',
      equity: '12-20%',
      salary: '₹12-20 LPA',
      skills: ['Product Strategy', 'UX Design', 'Healthcare', 'Analytics'],
      description: 'Shape the product strategy for our digital health platform.',
      postedDate: '1 week ago',
      applicants: 8
    },
    {
      id: 3,
      title: 'Co-Founder & CMO',
      startups: 'GreenTech',
      logo: '🌱',
      location: 'Delhi',
      type: 'Full-time',
      equity: '8-15%',
      salary: '₹10-18 LPA',
      skills: ['Digital Marketing', 'Brand Strategy', 'B2B Sales', 'Content'],
      description: 'Drive our marketing strategy and build brand awareness.',
      postedDate: '3 days ago',
      applicants: 15
    },
    {
      id: 4,
      title: 'Co-Founder & COO',
      startups: 'FinanceFlow',
      logo: '💰',
      location: 'Pune',
      type: 'Full-time',
      equity: '6-12%',
      salary: '₹18-28 LPA',
      skills: ['Operations', 'Finance', 'Process Optimization', 'Team Management'],
      description: 'Scale our operations and build efficient business processes.',
      postedDate: '5 days ago',
      applicants: 6
    }
  ];

  const filteredJobs = jobListings.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.startups.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
          <div className="flex justify-between items-center mb-4">
            <Link
              to="/cofounders"
              className="inline-flex items-center text-gray-600 hover:text-[#051024]"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Job Seekers
            </Link>
            <Link
              to="/bookmarks"
              className="inline-flex items-center text-[#051024] hover:text-[#051024]/80"
            >
              <Bookmark className="h-5 w-5 mr-2" />
              View Bookmarks
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-[#051024] mb-2">Find Your Next Opportunity</h1>
          <p className="text-gray-600">
            Discover co-founder roles at innovative startups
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
                  placeholder="Search roles, companies, or skills..."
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
                <option value="newest">Newest</option>
                <option value="equity-high">Highest Equity</option>
                <option value="salary-high">Highest Salary</option>
              </select>
              <button className="flex items-center px-4 py-3 border border-[#051024]/20 rounded-lg hover:bg-[#F5F5F7] bg-white">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Sector Filter */}
            <div className="bg-[#F5F5F7] rounded-xl shadow-sm p-6 mb-6 border border-[#051024]/10">
              <h3 className="text-lg font-semibold text-[#051024] mb-4">Sectors</h3>
              <div className="space-y-2">
                {sectors.map((sector) => (
                  <button
                    key={sector.id}
                    onClick={() => setSelectedSector(sector.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedSector === sector.id
                        ? 'bg-[#051024] text-white'
                        : 'hover:bg-white text-[#051024]'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{sector.name}</span>
                      <span className={`text-xs ${
                        selectedSector === sector.id ? 'text-white/80' : 'text-[#051024]/60'
                      }`}>{sector.count}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

 
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-[#051024] mb-2">
                {filteredJobs.length} Co-Founder Opportunities
              </h2>
              <p className="text-gray-600">
                {searchTerm ? `Results for "${searchTerm}"` : 'All available positions'}
              </p>
            </div>

            <div className="space-y-6">
              {filteredJobs.map((job) => (
                <div key={job.id} className="bg-[#F5F5F7] rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-[#051024]/10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start">
                      <span className="text-3xl mr-4">{job.logo}</span>
                      <div>
                        <h3 className="text-xl font-semibold text-[#051024] mb-1">{job.title}</h3>
                        <p className="text-[#051024]/70 mb-2">{job.startups}</p>
                        <div className="flex items-center text-sm text-[#051024]/60 space-x-4">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {job.applicants} applicants
                          </div>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        if (bookmarkedJobs.includes(job.id)) {
                          setBookmarkedJobs(bookmarkedJobs.filter(id => id !== job.id));
                          setNotification({message: 'Removed from bookmarks', isVisible: true});
                        } else {
                          setBookmarkedJobs([...bookmarkedJobs, job.id]);
                          setNotification({message: 'Added to bookmarks', isVisible: true});
                        }
                        setTimeout(() => setNotification({message: '', isVisible: false}), 3000);
                      }}
                      className={`p-2 ${bookmarkedJobs.includes(job.id) ? 'text-[#051024]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <Bookmark className="h-5 w-5" fill={bookmarkedJobs.includes(job.id) ? '#051024' : 'none'} />
                    </button>
                  </div>

                  <p className="text-[#051024]/70 mb-4">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.map((skill, index) => (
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
                        <DollarSign className="h-4 w-4 mr-1" />
                        <span className="font-medium">{job.salary}</span>
                      </div>
                      <div className="flex items-center text-sm text-[#051024]/70">
                        <Building2 className="h-4 w-4 mr-1" />
                        <span className="font-medium">{job.equity} equity</span>
                      </div>
                      <span className="text-sm text-[#051024]/60">{job.postedDate}</span>
                    </div>
                    <div className="flex space-x-3">
                      <button 
                        onClick={() => {
                          if (bookmarkedJobs.includes(job.id)) {
                            setBookmarkedJobs(bookmarkedJobs.filter(id => id !== job.id));
                            setNotification({message: 'Removed from bookmarks', isVisible: true});
                          } else {
                            setBookmarkedJobs([...bookmarkedJobs, job.id]);
                            setNotification({message: 'Added to bookmarks', isVisible: true});
                          }
                          setTimeout(() => setNotification({message: '', isVisible: false}), 3000);
                        }}
                        className="px-4 py-2 border border-[#051024] text-[#051024] rounded-lg hover:bg-white transition-colors flex items-center"
                      >
                        {bookmarkedJobs.includes(job.id) ? 'Saved' : 'Save'}
                        <Bookmark className="h-4 w-4 ml-2" fill={bookmarkedJobs.includes(job.id) ? '#051024' : 'none'} />
                      </button>
                      <Link
                        to={`/job/${job.id}`}
                        className="px-4 py-2 bg-[#051024] text-white rounded-lg hover:bg-[#051024]/90 transition-colors flex items-center"
                      >
                        View Job
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="px-6 py-3 border border-[#051024]/20 text-[#051024] rounded-lg hover:bg-[#F5F5F7] transition-colors bg-white">
                Load More Opportunities
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindJobs;