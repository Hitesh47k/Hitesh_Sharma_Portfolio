import { motion } from 'motion/react';
import { ExternalLink, Github, Search, Star } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  
  const projects = [
    {
      title: 'Superwave Communication & Infrasolution Limited – Corporate Website',
      desc: 'Designed and developed a modern, responsive, and professional corporate website for Superwave Communication & Infrasolution Limited to effectively showcase services, projects, AI initiatives, and career opportunities. Focused on delivering a premium user experience and a scalable architecture.',
      tags: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
      category: 'Full Stack',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      isFeatured: true
    },
    {
      title: 'AI Centre Website',
      desc: 'An intelligent resource portal built for AI learning and tools. Features real-time AI API integrations and a modern dashboard.',
      tags: ['React', 'AI', 'TensorFlow', 'Python'],
      category: 'AI',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'NOU e-Gyan Portal',
      desc: 'A highly scalable e-learning management system built for universities to manage courses, students, and materials securely.',
      tags: ['Django', 'Python', 'SQL', 'Bootstrap'],
      category: 'Full Stack',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Weather Forecasting App',
      desc: 'Real-time weather application utilizing OpenWeather API. Features dynamic backgrounds based on weather conditions.',
      tags: ['JavaScript', 'API', 'Frontend'],
      category: 'Frontend',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Scientific Calculator',
      desc: 'A complex mathematical operations tool built for web browsers with a focus on accuracy and responsive design.',
      tags: ['React', 'TypeScript', 'Math'],
      category: 'Frontend',
      image: 'https://images.unsplash.com/photo-1611078726521-4f0f0896fb10?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Responsive Portfolio Template',
      desc: 'A premium, cloneable portfolio template designed for developers to showcase their work effectively.',
      tags: ['Tailwind CSS', 'HTML5', 'UI/UX'],
      category: 'Frontend',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Data Visualizer Pipeline',
      desc: 'A Python script set to parse, analyze, and visualize large SQL dumps for administrative reporting.',
      tags: ['Python', 'Database', 'Pandas'],
      category: 'Database',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const categories = ['All', 'AI', 'Full Stack', 'Frontend', 'Database', 'Python'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter || p.tags.includes(filter));

  return (
    <div className="w-full mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Featured <span className="text-accent">Projects</span></h1>
        <p className="text-text-main/60 max-w-2xl mx-auto">Explore some of my recent work across AI, full-stack development, and database administration.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center justify-center gap-2 mb-10"
      >
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat 
                ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                : 'bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 text-text-main/70 hover:text-text-main'
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((proj, idx) => {
          const isFeatured = (proj as any).isFeatured;
          return (
            <motion.div 
              key={proj.title}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (idx % 6) * 0.1 }}
              className={`glass-panel rounded-3xl overflow-hidden group flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                isFeatured ? 'md:col-span-2 lg:col-span-3 lg:flex-row border border-yellow-400/20 shadow-yellow-500/5' : 'h-full'
              }`}
            >
              <div className={`relative overflow-hidden ${
                isFeatured ? 'h-64 lg:h-auto lg:w-1/2 shrink-0' : 'h-48'
              }`}>
                <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-60 z-10"></div>
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-bg/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold border border-glass-border">
                    {proj.category}
                  </span>
                </div>
                {isFeatured && (
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-yellow-400 text-yellow-950 px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1 border border-yellow-300">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  </div>
                )}
              </div>
              
              <div className={`p-6 flex flex-col flex-1 relative z-20 ${
                isFeatured ? 'lg:p-8 lg:justify-center' : ''
              }`}>
                <h3 className={`font-bold mb-3 group-hover:text-primary transition-colors display-font ${
                  isFeatured ? 'text-2xl' : 'text-xl'
                }`}>{proj.title}</h3>
                
                {isFeatured && (
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-xs font-medium text-text-main/60">
                    <span>Client: Superwave Communication & Infrasolution</span>
                    <span>Role: Frontend Developer</span>
                    <span>Duration: 2026</span>
                  </div>
                )}

                <p className={`text-sm text-text-main/70 mb-6 flex-1 ${
                  isFeatured ? '' : 'line-clamp-3'
                }`}>{proj.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.tags.map(tag => (
                    <span key={tag} className="text-xs bg-black/5 dark:bg-white/5 border border-glass-border px-2.5 py-1 rounded-md text-text-main/80">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className={`flex gap-3 mt-auto ${isFeatured ? 'flex-wrap' : ''}`}>
                  <button className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all min-w-[120px]">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </button>
                  <a href="https://github.com/Hitesh47k" target="_blank" rel="noopener noreferrer" className="flex-1 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-glass-border py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all min-w-[120px] btn-animate">
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  {isFeatured && (
                    <button className="flex-1 bg-secondary/10 hover:bg-secondary/20 border border-secondary/20 text-secondary py-2 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all min-w-[120px]">
                      <Search className="w-4 h-4" /> Project Details
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
