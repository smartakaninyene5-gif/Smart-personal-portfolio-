import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  demoUrl?: string;
  githubUrl?: string;
  category: 'Web Apps' | 'Business' | 'Landing Pages' | 'AI Projects';
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Nuet Cafe',
    description: 'A beautiful, responsive landing page for a modern cafe, showcasing menus, locations, and a warm atmosphere.',
    image: 'https://api.microlink.io/?url=https://nuetcafe.netlify.app/&screenshot=true&meta=false&embed=screenshot.url',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://nuetcafe.netlify.app/',
    category: 'Landing Pages',
  },
];

const categories = ['All', 'Web Apps', 'Business', 'Landing Pages', 'AI Projects'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter(
    (project) => activeFilter === 'All' || project.category === activeFilter
  );

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-electric-blue uppercase tracking-widest mb-2">My Work</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Featured Projects</h3>
          <div className="w-16 h-1 bg-electric-blue mx-auto mt-4 rounded-full mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === category
                    ? 'bg-electric-blue text-slate-900 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/60 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                    <a href={project.demoUrl || '#'} target={project.demoUrl ? "_blank" : undefined} rel="noopener noreferrer" className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors translate-y-4 group-hover:translate-y-0 duration-300">
                      <ExternalLink size={20} />
                    </a>
                    <a href={project.githubUrl || '#'} target={project.githubUrl ? "_blank" : undefined} rel="noopener noreferrer" className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-electric-blue hover:text-white transition-colors translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                      <Github size={20} />
                    </a>
                  </div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-electric-blue uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold">{project.title}</h4>
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="p-2 -mr-2 text-slate-400 hover:text-electric-blue transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
