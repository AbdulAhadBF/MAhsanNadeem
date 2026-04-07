import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-brand-gray-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-blue-200 max-w-3xl"
          >
            Ready to discuss your next project? Our team of experts is here to help.
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-brand-gray-100"
            >
              <h2 className="text-3xl font-bold text-brand-blue-900 mb-6">Send an Inquiry</h2>
              <p className="text-brand-gray-600 mb-8">
                Fill out the form below and a member of our engineering team will get back to you within 24 hours.
              </p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-brand-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-brand-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-gray-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-brand-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-brand-gray-700 mb-2">Service Needed</label>
                  <select 
                    id="service" 
                    className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent bg-white"
                  >
                    <option>Structural Analysis</option>
                    <option>Building Design</option>
                    <option>Seismic Retrofitting</option>
                    <option>Project Management</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-brand-gray-700 mb-2">Project Details</label>
                  <textarea 
                    id="message" 
                    rows={5}
                    className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent resize-none"
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-blue-900 hover:bg-brand-blue-800 text-white font-bold py-4 px-8 rounded-md transition-colors text-lg"
                >
                  Schedule Consultation
                </button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div>
                <h2 className="text-3xl font-bold text-brand-blue-900 mb-8">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-brand-blue-100 text-brand-blue-600 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-blue-900 mb-1">Office Location</h3>
                      <p className="text-brand-gray-600">123 Engineering Blvd, Suite 400<br />Metropolis, NY 10001</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-brand-blue-100 text-brand-blue-600 rounded-lg flex items-center justify-center shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-blue-900 mb-1">Phone</h3>
                      <p className="text-brand-gray-600">+1 (555) 123-4567<br />+1 (555) 987-6543 (Fax)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-brand-blue-100 text-brand-blue-600 rounded-lg flex items-center justify-center shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-blue-900 mb-1">Email</h3>
                      <p className="text-brand-gray-600">inquiries@mahsannadeem.com<br />careers@mahsannadeem.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-brand-blue-100 text-brand-blue-600 rounded-lg flex items-center justify-center shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-blue-900 mb-1">Business Hours</h3>
                      <p className="text-brand-gray-600">Monday - Friday: 8:00 AM - 6:00 PM<br />Saturday & Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-brand-gray-200 w-full h-[300px] rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-brand-gray-500 flex-col gap-2">
                  <MapPin size={48} />
                  <span className="font-medium">Interactive Map Integration</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
