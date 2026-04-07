import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Commercial', 'Residential', 'Industrial'];

  const projects = [
    {
      id: 1,
      title: 'Skyline Commercial Tower',
      category: 'Commercial',
      image: 'https://picsum.photos/seed/tower/800/600',
      description: 'A 45-story mixed-use tower featuring an innovative diagrid structural system.',
    },
    {
      id: 2,
      title: 'Riverside Residential Complex',
      category: 'Residential',
      image: 'https://picsum.photos/seed/residential/800/600',
      description: 'Multi-family housing complex designed with advanced seismic base isolation.',
    },
    {
      id: 3,
      title: 'Apex Industrial Facility',
      category: 'Industrial',
      image: 'https://picsum.photos/seed/industrial/800/600',
      description: 'Large-span manufacturing plant optimized for heavy machinery loads.',
    },
    {
      id: 4,
      title: 'Grand Plaza Hotel',
      category: 'Commercial',
      image: 'https://picsum.photos/seed/hotel/800/600',
      description: 'Luxury hotel featuring a cantilevered rooftop pool structure.',
    },
    {
      id: 5,
      title: 'Echo Valley Estates',
      category: 'Residential',
      image: 'https://picsum.photos/seed/estates/800/600',
      description: 'Custom luxury homes engineered for steep hillside terrain.',
    },
    {
      id: 6,
      title: 'Nexus Logistics Hub',
      category: 'Industrial',
      image: 'https://picsum.photos/seed/logistics/800/600',
      description: 'State-of-the-art distribution center with automated storage structural supports.',
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-blue-200 max-w-3xl"
          >
            Showcasing our commitment to structural excellence across diverse sectors.
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-6">
            <div className="flex items-center gap-2 text-brand-gray-600 font-medium">
              <Filter size={20} />
              <span>Filter by Type:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === cat 
                      ? 'bg-brand-blue-900 text-white' 
                      : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm border border-brand-gray-100 hover:shadow-xl transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-brand-blue-900 uppercase tracking-wider">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-brand-blue-900 mb-2 group-hover:text-brand-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-brand-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <Link to="/contact" className="inline-flex items-center gap-2 text-brand-blue-600 font-medium hover:text-brand-blue-800 transition-colors">
                      Discuss Similar Project <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
