import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CompaniesPage from './pages/CompaniesPage';
import JobSeekersPage from './pages/JobSeekersPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
// Legacy registration components
import JobSeekerRegistration from './components/registration/JobSeekerRegistration';
import CompanyRegistration from './components/registration/CompanyRegistration';
// New simplified registration components
import SimpleCompanyRegistration from './components/registration/SimpleCompanyRegistration';
// Profile components
import JobSeekerProfile from './components/profile/JobSeekerProfile';
import CompanyProfile from './components/profile/CompanyProfile';
import BookmarksPage from './pages/BookmarksPage';
import PostJob from './components/PostJob';
import FindJobs from './components/FindJobs';
import BrowseProfiles from './components/BrowseProfiles';
import ProfileDetails from './components/ProfileDetails';
import JobDetails from './components/JobDetails';
import CofounderRegistration from './components/registration/CofounderRegistration';

function App() {
  return (

    
    <div className="font-jakarta">
      {/* <Router basename="/nextco"> */}
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/startups" element={<CompaniesPage />} />
          <Route path="/co-founders" element={<JobSeekersPage />} />
          {/* Keep old routes for backward compatibility */}
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/cofounders" element={<JobSeekersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Legacy registration routes */}
          <Route path="/register/cofounder-full" element={<JobSeekerRegistration />} />
          <Route path="/register/startups-full" element={<CompanyRegistration />} />
          {/* New simplified registration routes */}
          <Route path="/register/cofounder" element={<CofounderRegistration />} />
          <Route path="/register/startups" element={<SimpleCompanyRegistration />} />
          {/* Profile completion routes */}
          <Route path="/profile/cofounder" element={<JobSeekerProfile />} />
          <Route path="/profile/startups" element={<CompanyProfile />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/find-jobs" element={<FindJobs />} />
          <Route path="/browse-profiles" element={<BrowseProfiles />} />
          <Route path="/profile/:id" element={<ProfileDetails />} />
          <Route path="/job/:id" element={<JobDetails />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;