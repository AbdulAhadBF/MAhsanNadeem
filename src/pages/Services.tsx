import { motion } from 'motion/react';
import { Ruler, Building2, HardHat, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      id: 'structural-analysis',
      title: 'Structural Analysis & Modeling',
      icon: <Ruler className="w-10 h-10 text-brand-blue-600" />,
      description: 'We utilize state-of-the-art finite element analysis (FEA) and 3D modeling software to simulate structural behavior under various load conditions.',
      benefits: ['Identify potential weaknesses early', 'Optimize material usage', 'Ensure code compliance', 'Reduce construction costs'],
      image: 'https://picsum.photos/seed/analysis/600/400'
    },
    {
      id: 'building-design',
      title: 'Building Design & Engineering',
      icon: <Building2 className="w-10 h-10 text-brand-blue-600" />,
      description: 'Comprehensive structural design for new construction, including commercial, residential, and industrial facilities. We work closely with architects to realize their vision safely.',
      benefits: ['Innovative structural systems', 'Sustainable design practices', 'Detailed construction documents', 'BIM integration'],
      image: 'https://picsum.photos/seed/design/600/400'
    },
    {
      id: 'seismic-retrofitting',
      title: 'Seismic Retrofitting',
      icon: <ShieldCheck className="w-10 h-10 text-brand-blue-600" />,
      description: 'Evaluation and upgrading of existing structures to improve their resistance to seismic activity, protecting both lives and property investments.',
      benefits: ['Risk assessment', 'Customized retrofit strategies', 'Historic preservation', 'Minimal disruption implementation'],
      image: 'https://picsum.photos/seed/seismic/600/400'
    },
    {
      id: 'project-management',
      title: 'Construction Administration',
      icon: <HardHat className="w-10 h-10 text-brand-blue-600" />,
      description: 'On-site observation and project management to ensure construction aligns with structural drawings and specifications.',
      benefits: ['Quality assurance', 'RFI resolution', 'Submittal review', 'Schedule adherence'],
      image: 'https://picsum.photos/seed/management/600/400'
    }
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-brand-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-blue-200 max-w-3xl"
          >
            Comprehensive engineering solutions designed to ensure safety, efficiency, and longevity for every structure.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="lg:w-1/2 w-full space-y-6">
                <div className="w-16 h-16 bg-brand-blue-50 rounded-xl flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h2 className="text-3xl font-bold text-brand-blue-900">{service.title}</h2>
                <p className="text-lg text-brand-gray-600 leading-relaxed">
                  {service.description}
                </p>
                
                <div>
                  <h3 className="text-xl font-semibold text-brand-blue-800 mb-4">Key Benefits:</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-brand-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-500 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-6">
                  <Link 
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white px-6 py-3 rounded-md font-medium transition-colors"
                  >
                    Request a Quote
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-brand-gray-50 py-20 border-t border-brand-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-blue-900 mb-6">Need a Custom Engineering Solution?</h2>
          <p className="text-lg text-brand-gray-600 mb-8">
            Our team is ready to tackle your most complex structural challenges. Contact us today to discuss your specific project requirements.
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-brand-blue-600 hover:bg-brand-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-md"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
