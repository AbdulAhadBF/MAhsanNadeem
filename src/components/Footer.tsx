import { Link } from 'react-router-dom';
import { HardHat, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white text-brand-blue-900 p-2 rounded-lg">
                <HardHat size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                Mahsannadeem<span className="text-brand-blue-400">.</span>
              </span>
            </Link>
            <p className="text-brand-blue-200 text-sm leading-relaxed">
              Precision engineering solutions for a resilient future. We deliver structural integrity, innovative design, and uncompromising quality.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-brand-blue-300 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-brand-blue-300 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-brand-blue-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-brand-blue-200 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link to="/services" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Our Services</Link></li>
              <li><Link to="/projects" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/blog" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Insights & News</Link></li>
              <li><Link to="/contact" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Structural Analysis</Link></li>
              <li><Link to="/services" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Building Design</Link></li>
              <li><Link to="/services" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Seismic Retrofitting</Link></li>
              <li><Link to="/services" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Project Management</Link></li>
              <li><Link to="/services" className="text-brand-blue-200 hover:text-white transition-colors text-sm">Consulting</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-brand-blue-200">
                <MapPin size={18} className="shrink-0 mt-0.5 text-brand-blue-400" />
                <span>123 Engineering Blvd, Suite 400<br />Metropolis, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-brand-blue-200">
                <Phone size={18} className="shrink-0 text-brand-blue-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-brand-blue-200">
                <Mail size={18} className="shrink-0 text-brand-blue-400" />
                <span>inquiries@mahsannadeem.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-blue-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-blue-400 text-sm">
            © {new Date().getFullYear()} Mahsannadeem Engineering. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-brand-blue-400">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
