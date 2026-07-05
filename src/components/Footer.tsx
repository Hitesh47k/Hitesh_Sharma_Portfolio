import { motion } from 'motion/react';
import { Github, Linkedin, Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResumeButton from './ResumeButton';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-panel rounded-t-3xl mt-12 px-8 py-12 flex flex-col relative overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 relative z-10">
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-3">
            <img src="/Hitesh_news.jfif" alt="Hitesh Sharma" className="w-8 h-8 rounded-full border border-primary/20 object-cover" />
            <div className="text-xl font-black tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent display-font">
              Hitesh Sharma
            </div>
          </div>
          <p className="text-sm text-text-main/70 leading-relaxed">
            Junior AI Engineer | Full Stack Developer | Database Administrator
          </p>
          <div className="flex gap-3">
            <a href="https://linkedin.com/in/hts444" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all btn-animate">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://github.com/Hitesh47k" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all btn-animate">
              <Github className="w-4 h-4" />
            </a>
            <a href="mailto:hitesh444sharma@gmail.com" className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all btn-animate">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 display-font">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-text-main/70">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/experience" className="hover:text-primary transition-colors">Experience</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
            <Link to="/skills" className="hover:text-primary transition-colors">Skills</Link>
            <Link to="/education" className="hover:text-primary transition-colors">Education</Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4 display-font">More Info</h4>
          <div className="flex flex-col gap-2 text-sm text-text-main/70">
            <Link to="/certifications" className="hover:text-primary transition-colors">Certifications</Link>
            <Link to="/research-paper" className="hover:text-primary transition-colors">Research Paper</Link>
            <Link to="/achievements" className="hover:text-primary transition-colors">Achievements</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4 display-font">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-text-main/70">
            <a href="mailto:hitesh444sharma@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors"><Mail className="w-4 h-4" /> hitesh444sharma@gmail.com</a>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> Available on Request</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> India</div>
            <div className="mt-2">
              <ResumeButton className="w-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-glass-border pt-6 flex items-center justify-center relative z-10">
        <div className="text-sm text-text-main/50 text-center">
          <p>© {new Date().getFullYear()} Hitesh Sharma. All rights reserved.</p>
        </div>
      </div>

      <button onClick={scrollToTop} className="absolute bottom-6 right-6 w-10 h-10 bg-black/5 dark:bg-white/5 border border-glass-border rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all z-20 backdrop-blur-md card-hover">
        <ArrowUp className="w-5 h-5" />
      </button>
    </motion.footer>
  );
}
