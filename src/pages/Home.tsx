import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Building2, Ruler, HardHat, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: 'Structural Analysis',
      description: 'Comprehensive evaluation of structural integrity using advanced modeling software.',
      icon: <Ruler className="w-8 h-8 text-brand-blue-600" />,
    },
    {
      title: 'Building Design',
      description: 'Innovative and resilient structural designs for commercial and residential projects.',
      icon: <Building2 className="w-8 h-8 text-brand-blue-600" />,
    },
    {
      title: 'Project Management',
      description: 'End-to-end oversight ensuring projects are delivered on time and within budget.',
      icon: <HardHat className="w-8 h-8 text-brand-blue-600" />,
    },
    {
      title: 'Seismic Retrofitting',
      description: 'Upgrading existing structures to withstand seismic activity and meet modern codes.',
      icon: <ShieldCheck className="w-8 h-8 text-brand-blue-600" />,
    },
  ];

  const projects = [
    {
      title: 'Skyline Commercial Tower',
      category: 'Commercial',
      image: 'https://picsum.photos/seed/tower/800/600',
    },
    {
      title: 'Riverside Residential Complex',
      category: 'Residential',
      image: 'https://picsum.photos/seed/residential/800/600',
    },
    {
      title: 'Apex Industrial Facility',
      category: 'Industrial',
      image: 'https://picsum.photos/seed/industrial/800/600',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/construction/1920/1080"
            alt="Construction Site"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-blue-900/70 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Engineering the <br className="hidden md:block" />
            <span className="text-brand-blue-200">Future of Infrastructure</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-gray-200 mb-10 max-w-3xl mx-auto font-light"
          >
            Mahsannadeem Engineering delivers precision, innovation, and uncompromising structural integrity for commercial, residential, and industrial projects.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="bg-brand-blue-600 hover:bg-brand-blue-500 text-white px-8 py-4 rounded-md font-semibold text-lg transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Request Consultation
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/projects"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-md font-semibold text-lg transition-colors flex items-center justify-center"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-brand-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-900 mb-4">Our Expertise</h2>
            <p className="text-brand-gray-600 text-lg">
              We provide comprehensive structural engineering services tailored to meet the unique demands of every project.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-brand-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="bg-brand-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-blue-100 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-blue-900 mb-3">{service.title}</h3>
                <p className="text-brand-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="text-brand-blue-600 font-medium flex items-center gap-1 hover:text-brand-blue-800 transition-colors">
                  Learn more <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img
                src="https://picsum.photos/seed/blueprint/800/1000"
                alt="Engineers reviewing blueprints"
                className="rounded-2xl shadow-xl object-cover h-[600px] w-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-900 mb-4">Why Choose Mahsannadeem Engineering?</h2>
                <p className="text-brand-gray-600 text-lg leading-relaxed">
                  With over two decades of experience, we bring unparalleled expertise and a commitment to excellence to every project. We don't just design structures; we engineer peace of mind.
                </p>
              </div>
              
              <ul className="space-y-4">
                {[
                  'Industry-leading structural analysis and modeling',
                  'Commitment to sustainable and resilient design',
                  'Rigorous quality control and safety standards',
                  'Transparent communication and project management',
                  'Proven track record of on-time, on-budget delivery'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-brand-blue-600 shrink-0 mt-0.5" />
                    <span className="text-brand-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-brand-blue-900 font-bold hover:text-brand-blue-700 transition-colors border-b-2 border-brand-blue-900 pb-1"
                >
                  Discover Our History
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-brand-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-brand-blue-200 text-lg">
                Explore our portfolio of landmark structures that define modern engineering excellence.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-white text-brand-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-brand-gray-100 transition-colors shrink-0"
            >
              View All Projects
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-900/90 via-brand-blue-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-brand-blue-300 text-sm font-semibold tracking-wider uppercase mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 text-brand-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <span>View Details</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture / CTA */}
      <section className="py-24 bg-brand-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-900 mb-6">Ready to Start Your Next Project?</h2>
          <p className="text-xl text-brand-gray-600 mb-10">
            Partner with Mahsannadeem Engineering for innovative, safe, and cost-effective structural solutions.
          </p>
          <form className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-brand-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="sr-only">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="project" className="sr-only">Project Details</label>
              <textarea
                id="project"
                rows={4}
                placeholder="Briefly describe your project..."
                className="w-full px-4 py-3 rounded-md border border-brand-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-500 focus:border-transparent resize-none"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-brand-blue-900 hover:bg-brand-blue-800 text-white font-bold py-4 px-8 rounded-md transition-colors text-lg"
            >
              Request a Consultation
            </button>
            <p className="text-sm text-brand-gray-500 mt-4">
              We'll get back to you within 24 hours. Your information is secure.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
