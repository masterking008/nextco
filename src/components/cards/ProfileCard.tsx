import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

interface ProfileCardProps {
  id: string;
  name: string;
  photo: string;
  title: string;
  skills: string[];
  experience: string;
  education: string;
  location: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  id,
  name,
  photo,
  title,
  skills,
  experience,
  education,
  location
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#051024]/10 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="bg-[#F5F5F7] h-16 w-16 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
            {photo}
          </div>
          <div>
            <h3 className="font-semibold text-[#051024] text-lg">{name}</h3>
            <p className="text-[#051024]/70 text-sm mb-2">{title}</p>
            <div className="flex flex-wrap gap-1 mb-3">
              {skills.slice(0, 3).map((skill, index) => (
                <span 
                  key={index}
                  className="px-2 py-0.5 bg-[#F5F5F7] text-[#051024]/70 text-xs rounded-full"
                >
                  {skill}
                </span>
              ))}
              {skills.length > 3 && (
                <span className="text-xs text-[#051024]/50">+{skills.length - 3} more</span>
              )}
            </div>
            <div className="flex flex-wrap text-xs text-[#051024]/60 gap-3">
              <div className="flex items-center">
                <Briefcase className="h-3 w-3 mr-1" />
                {experience}
              </div>
              <div className="flex items-center">
                <GraduationCap className="h-3 w-3 mr-1" />
                {education}
              </div>
              <div className="flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                {location}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#F5F5F7] p-3 flex justify-between items-center">
        <span className="text-xs text-[#051024]/60">Last active: 2 days ago</span>
        <Link 
          to={`/profile/${id}`}
          className="flex items-center text-sm text-[#051024] hover:text-[#051024]/80"
        >
          View Profile
          <ArrowRight className="h-4 w-4 ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default ProfileCard;