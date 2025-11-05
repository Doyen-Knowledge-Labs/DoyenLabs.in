import { Link } from 'react-router-dom'
// Import all the icons we need
import { 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube, 
  FaFacebookF, 
  FaWhatsapp 
} from 'react-icons/fa6'
import { FaXTwitter } from 'react-icons/fa6'
import DoyenLogo from '../assets/Logo.png'

export const Footer = () => {
  return (
    // Main footer container with our gunmetal and powder-blue colors
    <footer className="bg-[#293241] text-[#98C1D9]">
      <div className="container mx-auto px-4 py-12">
        {/* Main grid:
          - 1 column on mobile (stacks)
          - 3 columns on medium/desktop
        */}
        <div className="grid gap-12 md:grid-cols-3">
          
          {/* --- Column 1: Brand --- */}
          <div>
            <Link to="/" className="flex items-center space-x-2">
              <img src={DoyenLogo} alt="Doyen Knowledge Labs" className="h-10" />
              <span className="text-xl font-bold text-white">
                Doyen Knowledge Labs
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#E0FBFC]">
              Innovate. Learn. Contribute.
            </p>
          </div>

          {/* --- Column 2: Quick Links (Sitemap) --- */}
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/departments" className="hover:text-white">Departments</Link></li>
              <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link to="/internships" className="hover:text-white">Internships</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/#contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* --- Column 3: Follow Us (Socials) --- */}
          <div>
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <p className="mt-4 text-sm">
              Stay up to date with our latest projects and tutorials.
            </p>
            {/* Social media icons */}
            <div className="mt-4 flex space-x-4">
              <a href="#" aria-label="LinkedIn" className="text-2xl text-[#98C1D9] hover:text-white">
                <FaLinkedinIn />
              </a>
              <a href="#" aria-label="YouTube" className="text-2xl text-[#98C1D9] hover:text-white">
                <FaYoutube />
              </a>
              <a href="#" aria-label="Instagram" className="text-2xl text-[#98C1D9] hover:text-white">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Twitter" className="text-2xl text-[#98C1D9] hover:text-white">
                <FaXTwitter />
              </a>
              <a href="#" aria-label="Facebook" className="text-2xl text-[#98C1D9] hover:text-white">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="WhatsApp" className="text-2xl text-[#98C1D9] hover:text-white">
                <FaWhatsapp />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* --- Bottom Copyright Bar --- */}
      <div className="border-t border-[#3D5A80] py-4">
        <p className="text-center text-sm text-[#98C1D9]">
          &copy; {new Date().getFullYear()} Doyen Knowledge Labs. All rights reserved.
        </p>
      </div>
    </footer>
  )
}