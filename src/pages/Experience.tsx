import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Junior AI Engineer',
      company: 'Superwave Communication & Infrasolution Limited',
      location: 'Gurugram',
      date: 'September 2026 – Present',
      description: 'Developing AI-powered applications, building Generative AI solutions, AI assistants and chatbots. Working on Computer Vision projects, OCR & Document Intelligence, AI-powered Web Applications, and AI automation workflows. Focused on Prompt Engineering, AI model integration, and Full Stack AI Development.',
      tech: ['Generative AI', 'Computer Vision', 'Prompt Engineering', 'AI Automation'],
      isCurrent: true
    },
    {
      role: 'Junior Database Administrator',
      company: 'Superwave Communication & Infrasolution Limited',
      location: 'Gurugram',
      date: 'September 2025 – August 2026',
      description: 'Responsible for Database Backup & Recovery, SQL Query Optimization, Database Monitoring, Server Monitoring, Stored Procedures, Performance Tuning, Database Maintenance, and Troubleshooting database issues.',
      tech: ['Database Monitoring', 'SQL Optimization', 'Performance Tuning', 'Stored Procedures']
    },
    {
      role: 'Python Full Stack Developer Intern',
      company: 'Softpro India Pvt. Ltd.',
      location: 'Sector 63, Noida',
      date: 'March 2025 – August 2025',
      description: 'Developed full-stack web applications using Python and Django. Built responsive user interfaces with HTML, CSS, Bootstrap, and JavaScript. Worked on authentication, CRUD operations, and backend APIs. Designed dynamic and responsive web applications. Collaborated with the development team throughout the internship.',
      tech: ['Python', 'Django', 'JavaScript', 'HTML/CSS', 'Bootstrap']
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold display-font mb-4">Professional <span className="text-primary">Experience</span></h1>
        <p className="text-text-main/60">My career journey and professional roles.</p>
      </motion.div>

      <div className="relative space-y-12 pb-8">
        {/* Animated Timeline Line */}
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-px bg-gradient-to-b from-transparent via-glass-border to-transparent"
        />

        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.15 + 0.3, duration: 0.5 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15 + 0.1, type: "spring" }}
              className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-bg bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 btn-animate"
            >
              <Briefcase className="w-4 h-4" />
            </motion.div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel rounded-2xl p-6 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-primary/30 relative overflow-hidden group/card card-hover">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col 2xl:flex-row 2xl:items-start justify-between mb-3 gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-bold text-xl text-text-main group-hover/card:text-primary transition-colors">{exp.role}</h3>
                    {exp.isCurrent && (
                      <span className="bg-primary/20 text-primary border border-primary/30 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">
                        Current
                      </span>
                    )}
                  </div>
                  <span className="bg-black/5 dark:bg-white/5 border border-glass-border px-3 py-1.5 rounded-xl text-xs font-semibold flex items-start sm:items-center gap-2 group-hover/card:border-primary/20 group-hover/card:bg-primary/5 transition-colors text-left shrink-0 card-hover">
                    <Calendar className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0" /> 
                    <span className="leading-snug">{exp.date}</span>
                  </span>
                </div>
                <div className="text-accent font-medium mb-1 flex items-center gap-2">
                  {exp.company}
                </div>
                <div className="text-sm text-text-main/50 flex items-center gap-1.5 mb-4">
                  <MapPin className="w-3.5 h-3.5" /> {exp.location}
                </div>
                <p className="text-text-main/70 text-sm leading-relaxed mb-6 group-hover/card:text-text-main/90 transition-colors">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(tech => (
                    <span key={tech} className="bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-md font-medium border border-primary/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
