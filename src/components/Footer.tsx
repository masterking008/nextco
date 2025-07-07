import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#051024]/10 overflow-hidden bg-[#fffefe]/90 backdrop-blur-sm">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start">
            <a href="https://www.ecell.in/" target="_blank" rel="noopener noreferrer" className="block -ml-3">
              <img 
                src="https://eureka2022.s3.ap-south-1.amazonaws.com/ecell-logo2.png"
                alt="E-Cell Logo"
                className="w-[250px] invert"
                draggable="false"
              />
            </a>
            <h4 className="text-lg font-medium text-[#051024]/90 mt-3">CREATING JOB CREATORS</h4>
          </div>

          {/* Quick Links */}
          <div className="hidden md:block">
            <h3 className="text-lg font-semibold text-[#051024] mb-3 text-center md:text-left">QUICK LINKS</h3>
            <nav className="flex flex-col space-y-2 text-center md:text-left">
              <a href="https://www.ecell.in/esummit/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">E-Summit</a>
              <a href="https://www.ecell.in/eureka/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">Eureka!</a>
              {/* <a href="https://www.ecell.in/eurekajunior/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">Eureka! Junior</a> */}
              <a href="https://www.ecell.in/eurekagcc" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">Eureka! GCC</a>
              <a href="https://www.ecell.in/nec" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">NEC</a>
              <a href="https://www.ecell.in/fincof/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">FInCoF</a>
              {/* <a href="https://www.ecell.in/necjunior/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">NEC Junior</a> */}
              <a href="https://www.ecell.in/illuminate" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">illuminate</a>
              {/* <a href="https://www.ecell.in/ca/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">Campus Ambassador</a> */}
            </nav>
          </div>

          {/* Reach */}
          <div className="hidden md:block">
            <h3 className="text-lg font-semibold text-[#051024] mb-3 text-center md:text-left">REACH US</h3>
            <div className="text-center md:text-left">
              <a href="https://goo.gl/maps/7JNM1Ax7w3QMH3jf7" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">
                <address className="not-italic">
                  E-Cell Office,<br/>
                  Student Activity Centre (SAC),<br/>
                  IIT Bombay, Powai,<br/>
                  Mumbai, India
                </address>
              </a>
            </div>
          </div>

          {/* Contact & Social Links */}
          <div className="md:block">
            <h3 className="text-lg font-semibold text-[#051024] mb-3 text-center md:text-left">CONTACT US</h3>
            <div className="text-center md:text-left">
              <a href="mailto:nextco@ecell.in" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 underline hover:text-[#051024] transition block mb-2">
                nextco@ecell.in
              </a>
            </div>
            <h3 className="text-lg font-semibold text-[#051024] mb-3 text-center md:text-left">FOLLOW US</h3>

            <div className="flex justify-center md:justify-start space-x-4 my-2">
              <a href="https://www.linkedin.com/company/ecell_iitb/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">
                <img src="https://2k21.s3.amazonaws.com/s3uploadapi/linkedin-1.svg" alt="linkedin" className="w-8 h-8" />
              </a>
              <a href="https://www.instagram.com/iitbombay_ecell/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">
                <img src="https://2k21.s3.amazonaws.com/s3uploadapi/instagram.svg" alt="instagram" className="w-8 h-8" />
              </a>
              <a href="https://twitter.com/ecell_iitb" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">
                <img src="https://2k21.s3.amazonaws.com/s3uploadapi/twitter-x.svg" alt="twitter" className="w-8 h-8" />
              </a>
              <a href="https://www.youtube.com/user/entrepreneurshipcell" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">
                <img src="https://2k21.s3.amazonaws.com/s3uploadapi/youtube.svg" alt="youtube" className="w-8 h-8" />
              </a>
              <a href="https://www.facebook.com/ecell.in/" target="_blank" rel="noopener noreferrer" className="text-[#051024]/80 hover:text-[#051024] transition">
                <img src="https://2k21.s3.amazonaws.com/s3uploadapi/facebook-1.svg" alt="facebook" className="w-8 h-8" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-[#051024]/10 text-center">
          <p className="text-[#051024]/60 text-sm">© {currentYear} E-Cell, IIT Bombay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;