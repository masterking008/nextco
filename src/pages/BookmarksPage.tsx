import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Building2, User, Trash2, Search } from 'lucide-react';

interface BookmarkItem {
  id: string;
  type: 'job' | 'profile';
  title: string;
  company?: string;
  name?: string;
  role?: string;
  location: string;
  date: string;
}

const BookmarksPage: React.FC = () => {
  // Mock data - would be fetched from API in real implementation
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([
    {
      id: '1',
      type: 'job',
      title: 'Technical Co-Founder',
      company: 'TechStart AI',
      location: 'Mumbai',
      date: '2023-11-15'
    },
    {
      id: '2',
      type: 'profile',
      title: 'Full Stack Developer',
      name: 'Rahul Sharma',
      role: 'Senior Developer',
      location: 'Bangalore',
      date: '2023-11-10'
    },
    {
      id: '3',
      type: 'job',
      title: 'Marketing Co-Founder',
      company: 'GrowthHackers',
      location: 'Delhi',
      date: '2023-11-05'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'jobs' | 'profiles'>('all');

  const handleRemoveBookmark = (id: string) => {
    setBookmarks(bookmarks.filter(bookmark => bookmark.id !== id));
  };

  const filteredBookmarks = bookmarks.filter(bookmark => {
    const matchesSearch = 
      bookmark.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (bookmark.company && bookmark.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (bookmark.name && bookmark.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'jobs') return bookmark.type === 'job' && matchesSearch;
    if (filter === 'profiles') return bookmark.type === 'profile' && matchesSearch;
    return false;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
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
            <Link to="/profile/cofounder" className="text-sm text-[#051024] hover:text-[#051024]/80">
              My Profile
            </Link>
            <button className="text-sm text-[#051024] hover:text-[#051024]/80">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#051024]">My Bookmarks</h1>
            <p className="text-gray-600 mt-1">
              View and manage your saved jobs and profiles
            </p>
          </div>
          <div className="flex items-center">
            <Bookmark className="h-5 w-5 text-[#051024] mr-2" />
            <span className="text-[#051024] font-medium">{bookmarks.length} Saved Items</span>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#051024] focus:border-[#051024]"
                placeholder="Search bookmarks..."
              />
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'all' 
                    ? 'bg-[#051024] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('jobs')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'jobs' 
                    ? 'bg-[#051024] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Jobs
              </button>
              <button
                onClick={() => setFilter('profiles')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'profiles' 
                    ? 'bg-[#051024] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Profiles
              </button>
            </div>
          </div>
        </div>

        {/* Bookmarks List */}
        <div className="space-y-4">
          {filteredBookmarks.length > 0 ? (
            filteredBookmarks.map((bookmark) => (
              <div 
                key={bookmark.id} 
                className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 hover:border-[#051024]/20 transition-colors"
              >
                <div className="flex justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${
                      bookmark.type === 'job' ? 'bg-blue-50' : 'bg-green-50'
                    }`}>
                      {bookmark.type === 'job' ? (
                        <Building2 className="h-6 w-6 text-blue-600" />
                      ) : (
                        <User className="h-6 w-6 text-green-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#051024]">{bookmark.title}</h3>
                      {bookmark.type === 'job' ? (
                        <p className="text-gray-600">{bookmark.company}</p>
                      ) : (
                        <p className="text-gray-600">{bookmark.name} • {bookmark.role}</p>
                      )}
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <span>{bookmark.location}</span>
                        <span className="mx-2">•</span>
                        <span>Saved on {formatDate(bookmark.date)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Link 
                      to={bookmark.type === 'job' ? `/job/${bookmark.id}` : `/profile/${bookmark.id}`}
                      className="px-4 py-2 text-sm bg-[#051024]/10 text-[#051024] rounded-lg hover:bg-[#051024]/20"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => handleRemoveBookmark(bookmark.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      title="Remove bookmark"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <Bookmark className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-700 mb-1">No bookmarks found</h3>
              <p className="text-gray-500">
                {searchTerm 
                  ? "No bookmarks match your search criteria" 
                  : "You haven't saved any items yet"}
              </p>
              {!searchTerm && (
                <div className="mt-4">
                  <Link 
                    to="/find-jobs" 
                    className="text-[#051024] hover:text-[#051024]/80 font-medium"
                  >
                    Browse opportunities
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookmarksPage;