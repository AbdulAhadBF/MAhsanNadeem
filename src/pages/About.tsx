import { motion } from 'motion/react';
import { Award, Users, Target, History } from 'lucide-react';

export default function About() {
  const team = [
    {
      name: 'Dr. Sarah Jenkins',
      role: 'Principal Structural Engineer',
      image: 'https://picsum.photos/seed/sarah/400/400',
      bio: 'Ph.D. in Structural Engineering with 20+ years of experience in high-rise design.'
    },
    {
      name: 'Michael Chen',
      role: 'Lead Project Manager',
      image: 'https://picsum.photos/seed/michael/400/400',
      bio: 'Specializes in complex commercial developments and seismic retrofitting.'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Senior Design Engineer',
      image: 'https://picsum.photos/seed/elena/400/400',
      bio: 'Expert in sustainable materials and innovative architectural structures.'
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
            About Mahsannadeem
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-blue-200 max-w-3xl"
          >
            Building the foundation for tomorrow's landmarks through precision, innovation, and unwavering integrity.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="w-12 h-12 bg-brand-blue-100 text-brand-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h2 className="text-3xl font-bold text-brand-blue-900">Our Mission</h2>
              <p className="text-lg text-brand-gray-600 leading-relaxed">
                To deliver exceptional structural engineering solutions that ensure safety, optimize resources, and bring our clients' architectural visions to life. We are committed to pushing the boundaries of what's possible while maintaining the highest standards of structural integrity.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="w-12 h-12 bg-brand-blue-100 text-brand-blue-600 rounded-lg flex items-center justify-center mb-6">
                <History size={24} />
              </div>
              <h2 className="text-3xl font-bold text-brand-blue-900">Our History</h2>
              <p className="text-lg text-brand-gray-600 leading-relaxed">
                Founded in 2005, Mahsannadeem Engineering began as a small consultancy focused on residential retrofitting. Today, we are a premier firm handling multi-million dollar commercial and industrial projects across the country, recognized for our technical excellence and innovative approach.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Certifications */}
      <section className="bg-brand-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Years Experience', value: '20+' },
              { label: 'Projects Completed', value: '500+' },
              { label: 'Licensed Engineers', value: '25' },
              { label: 'Industry Awards', value: '15' }
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-4xl md:text-5xl font-bold text-brand-blue-600 mb-2">{stat.value}</div>
                <div className="text-brand-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-900 mb-4">Meet Our Leadership</h2>
            <p className="text-brand-gray-600 text-lg">
              Our team of licensed professional engineers brings decades of combined experience to every challenge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-square">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl font-bold text-brand-blue-900 mb-1">{member.name}</h3>
                <p className="text-brand-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-brand-gray-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
