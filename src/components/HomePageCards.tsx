import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProfileCard from './cards/ProfileCard';
import JobCard from './cards/JobCard';
import CompanyCard from './cards/CompanyCard';

// Mock data for profiles
const profilesData = [
  {
    id: '1',
    name: 'Rahul Sharma',
    photo: '👨‍💻',
    title: 'Full Stack Developer',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    experience: '5+ years',
    education: 'B.Tech, Computer Science',
    location: 'Bangalore'
  },
  {
    id: '2',
    name: 'Priya Patel',
    photo: '👩‍💼',
    title: 'Product Manager',
    skills: ['Product Strategy', 'UX Design', 'Agile', 'Data Analysis'],
    experience: '4+ years',
    education: 'MBA, Product Management',
    location: 'Mumbai'
  },
  {
    id: '3',
    name: 'Amit Kumar',
    photo: '👨‍🔧',
    title: 'DevOps Engineer',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'GCP'],
    experience: '3+ years',
    education: 'M.Tech, Cloud Computing',
    location: 'Pune'
  }
];

// Mock data for companies
const companiesData = [
  {
    id: '1',
    name: 'TechFlow',
    logo: '🚀',
    industry: 'SaaS / AI',
    location: 'Bangalore',
    size: '15-50 employees',
    funding: 'Seed ($2M)'
  },
  {
    id: '2',
    name: 'GreenTech',
    logo: '🌱',
    industry: 'CleanTech / Sustainability',
    location: 'Delhi',
    size: '5-15 employees',
    funding: 'Pre-seed ($500K)'
  },
  {
    id: '3',
    name: 'FinanceFlow',
    logo: '💰',
    industry: 'FinTech',
    location: 'Pune',
    size: '20-50 employees',
    funding: 'Series A ($5M)'
  }
];

// Mock data for jobs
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
    postedDate: '2 days ago'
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
    postedDate: '3 days ago'
  },
  {
    id: '3',
    title: 'Co-Founder & COO',
    company: 'FinanceFlow',
    logo: '💰',
    location: 'Pune',
    type: 'Full-time',
    equity: '6-12%',
    salary: '₹18-28 LPA',
    postedDate: '5 days ago'
  }
];

const HomePageCards: React.FC = () => {
  return (
    <div className="py-16 bg-[#FEFEFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Talent Section */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#051024]">Top Talent</h2>
              <p className="text-[#051024]/70">Find the perfect co-founder for your startup</p>
            </div>
            <Link 
              to="/browse-profiles"
              className="flex items-center text-[#051024] hover:text-[#051024]/80"
            >
              View All Profiles
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profilesData.map(profile => (
              <ProfileCard 
                key={profile.id}
                id={profile.id}
                name={profile.name}
                photo={profile.photo}
                title={profile.title}
                skills={profile.skills}
                experience={profile.experience}
                education={profile.education}
                location={profile.location}
              />
            ))}
          </div>
        </div>
        
        {/* Featured Companies Section */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#051024]">Explore Startups</h2>
            </div>
            <Link 
              to="/companies"
              className="flex items-center text-[#051024] hover:text-[#051024]/80"
            >
              View All Startups
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companiesData.map(company => (
              <CompanyCard 
                key={company.id}
                id={company.id}
                name={company.name}
                logo={company.logo}
                industry={company.industry}
                location={company.location}
                size={company.size}
                funding={company.funding}
              />
            ))}
          </div>
        </div>
        
        {/* Top Jobs Section */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#051024]">Co-founder Opportunities</h2>
              <p className="text-[#051024]/70">Exciting co-founder roles at innovative startups</p>
            </div>
            <Link 
              to="/find-jobs"
              className="flex items-center text-[#051024] hover:text-[#051024]/80"
            >
              View All Opportunities
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobsData.map(job => (
              <JobCard 
                key={job.id}
                id={job.id}
                title={job.title}
                company={job.company}
                logo={job.logo}
                location={job.location}
                type={job.type}
                equity={job.equity}
                salary={job.salary}
                postedDate={job.postedDate}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePageCards;