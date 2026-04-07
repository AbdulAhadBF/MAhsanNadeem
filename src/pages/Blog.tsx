import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'The Future of Seismic Retrofitting in Urban Centers',
      excerpt: 'Exploring new materials and methodologies that are making seismic upgrades more efficient and less disruptive to existing building occupants.',
      date: 'October 15, 2025',
      author: 'Dr. Sarah Jenkins',
      category: 'Engineering Insights',
      image: 'https://picsum.photos/seed/seismic-blog/800/500'
    },
    {
      id: 2,
      title: 'Sustainable Structural Design: Beyond the Basics',
      excerpt: 'How structural engineers are contributing to net-zero building goals through optimized material selection and innovative framing systems.',
      date: 'September 28, 2025',
      author: 'Elena Rodriguez',
      category: 'Sustainability',
      image: 'https://picsum.photos/seed/sustainable/800/500'
    },
    {
      id: 3,
      title: 'Case Study: Overcoming Foundation Challenges in Coastal Areas',
      excerpt: 'A detailed look at the engineering solutions implemented for the Marina Bay development project, dealing with high water tables and liquefaction risks.',
      date: 'September 10, 2025',
      author: 'Michael Chen',
      category: 'Case Studies',
      image: 'https://picsum.photos/seed/foundation/800/500'
    }
  ];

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
            Insights & News
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-blue-200 max-w-3xl"
          >
            Expert perspectives on structural engineering, industry trends, and project case studies.
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content - Blog Posts */}
            <div className="lg:col-span-2 space-y-12">
              {posts.map((post, index) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-gray-100"
                >
                  <div className="aspect-[2/1] overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-sm text-brand-gray-500 mb-4">
                      <span className="bg-brand-blue-50 text-brand-blue-700 px-3 py-1 rounded-full font-medium">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        {post.author}
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold text-brand-blue-900 mb-4 hover:text-brand-blue-600 transition-colors cursor-pointer">
                      {post.title}
                    </h2>
                    <p className="text-brand-gray-600 mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <button className="text-brand-blue-600 font-semibold flex items-center gap-2 hover:text-brand-blue-800 transition-colors">
                      Read Full Article <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Newsletter Signup */}
              <div className="bg-brand-blue-900 text-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
                <p className="text-brand-blue-200 mb-6">
                  Get the latest engineering insights and company news delivered directly to your inbox.
                </p>
                <form className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Your Email Address" 
                    className="w-full px-4 py-3 rounded-md bg-white/10 border border-brand-blue-700 text-white placeholder-brand-blue-300 focus:outline-none focus:ring-2 focus:ring-brand-blue-400"
                    required
                  />
                  <button 
                    type="submit"
                    className="w-full bg-brand-blue-500 hover:bg-brand-blue-400 text-white font-bold py-3 px-4 rounded-md transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>

              {/* Categories */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-gray-100">
                <h3 className="text-xl font-bold text-brand-blue-900 mb-6">Categories</h3>
                <ul className="space-y-3">
                  {['Engineering Insights', 'Case Studies', 'Sustainability', 'Company News', 'Industry Trends'].map((cat) => (
                    <li key={cat}>
                      <a href="#" className="text-brand-gray-600 hover:text-brand-blue-600 transition-colors flex items-center justify-between">
                        <span>{cat}</span>
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
