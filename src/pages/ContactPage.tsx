import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { cn } from "../libs/utils";
import { Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';

interface Contact {
  name: string;
  designation: string;
  email: string;
  contact: string;
  linkedin?: string;
  profile_pic: string;
}

const ContactCard = React.memo(({
  contact,
  index,
  hovered,
  setHovered
}: {
  contact: Contact;
  index: number;
  hovered: number | null;
  setHovered: React.Dispatch<React.SetStateAction<number | null>>;
}) => (
  <div 
    onMouseEnter={() => setHovered(index)}
    onMouseLeave={() => setHovered(null)}
    className={cn(
      "group relative bg-gradient-to-br from-[#F5F5F7] to-white p-8 rounded-3xl border border-[#051024]/10 text-center overflow-hidden transition-all duration-700 hover:shadow-2xl hover:shadow-[#051024]/10 hover:-translate-y-2",
      hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
    )}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-[#051024]/5 via-transparent to-[#051024]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
    
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute w-2 h-2 bg-[#051024]/20 rounded-full top-4 left-4 transform -translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 delay-100"></div>
      <div className="absolute w-1 h-1 bg-[#051024]/30 rounded-full top-8 right-8 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 delay-300"></div>
      <div className="absolute w-1.5 h-1.5 bg-[#051024]/25 rounded-full bottom-8 left-8 transform -translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 delay-500"></div>
    </div>
    
    <div className="relative z-10">
      <img 
        src={contact.profile_pic} 
        alt={contact.name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />
      <h3 className="text-xl font-semibold text-[#051024] mb-1">{contact.name}</h3>
      <p className="text-[#051024]/70 mb-3">{contact.designation}</p>
      <div className="flex items-center justify-center gap-2 mb-1">
        <Mail className="w-4 h-4 text-[#051024]/80" />
        <p className="text-[#051024]/80">{contact.email}</p>
      </div>
      <div className="flex items-center justify-center gap-2 mb-3">
        <Phone className="w-4 h-4 text-[#051024]/80" />
        <p className="text-[#051024]/80">{contact.contact}</p>
      </div>
      <div className="flex items-center justify-center gap-4">
        {contact.linkedin && (
          <a 
            href={contact.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        )}
        <a
          href={`https://wa.me/+91${contact.contact}`}
          target="_blank"
          rel="noopener noreferrer" 
          className="text-green-600 hover:text-green-800"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  </div>
));

ContactCard.displayName = "ContactCard";

const ContactPage: React.FC = () => {
  const [contacts] = useState<Contact[]>([
    {
      name: 'Amit Bhartiya',
      designation: 'Events & PR Head',
      email: 'amit@ecell.in',
      contact: '7878469798',
      linkedin: 'LinkedIn',
      profile_pic: 'https://2k21.s3.ap-south-1.amazonaws.com/1.png'
    },
    {
      name: 'Ishant',
      designation: 'Events & PR Head', 
      email: 'ishant@ecell.in',
      contact: '8512094092',
      linkedin: 'LinkedIn',
      profile_pic: 'https://2k21.s3.ap-south-1.amazonaws.com/2.png'
    },
    {
      name: 'Dinesh Sahu',
      designation: 'Web & Tech Head',
      email: 'dinesh@ecell.in', 
      contact: '8109286424',
      linkedin: 'LinkedIn',
      profile_pic: 'https://2k21.s3.ap-south-1.amazonaws.com/3.png'
    }
  ]);
  const [loading] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FEFEFF]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#051024] mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-[#051024]/70 max-w-3xl mx-auto leading-relaxed">
            Have questions or need support? Our team is here to help you succeed on your entrepreneurial journey.
          </p>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="text-[#051024]/70">Loading contacts...</div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
              {contacts.map((contact, index) => (
                <ContactCard
                  key={index}
                  contact={contact}
                  index={index}
                  hovered={hovered}
                  setHovered={setHovered}
                />
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default ContactPage;
