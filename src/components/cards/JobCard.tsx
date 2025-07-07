import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building2, Clock, DollarSign, ArrowRight } from 'lucide-react';

interface JobCardProps {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string;
  equity: string;
  salary: string;
  postedDate: string;
}

const JobCard: React.FC<JobCardProps> = ({
  id,
  title,
  company,
  logo,
  location,
  type,
  equity,
  salary,
  postedDate
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#051024]/10 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="bg-[#F5F5F7] h-14 w-14 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
            {logo}
          </div>
          <div>
            <h3 className="font-semibold text-[#051024] text-lg">{title}</h3>
            <p className="text-[#051024]/70 text-sm mb-3">{company}</p>
            <div className="flex flex-wrap text-xs text-[#051024]/60 gap-3 mb-3">
              <div className="flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                {location}
              </div>
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {type}
              </div>
              <div className="flex items-center">
                <Building2 className="h-3 w-3 mr-1" />
                {equity} equity
              </div>
            </div>
            <div className="flex items-center text-sm">
              <DollarSign className="h-4 w-4 mr-1 text-[#051024]" />
              <span className="font-medium text-[#051024]">{salary}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#F5F5F7] p-3 flex justify-between items-center">
        <span className="text-xs text-[#051024]/60">Posted: {postedDate}</span>
        <Link 
          to={`/job/${id}`}
          className="flex items-center text-sm text-[#051024] hover:text-[#051024]/80"
        >
          View Job
          <ArrowRight className="h-4 w-4 ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default JobCard;