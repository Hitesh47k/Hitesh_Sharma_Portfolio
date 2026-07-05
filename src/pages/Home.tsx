import { motion } from 'motion/react';
import { Download, Github, Linkedin, Mail, ArrowRight, BookOpen, Layers, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResumeButton from '../components/ResumeButton';
import Counter from '../components/Counter';

export default function Home() {
  return (
    <div className="flex flex-col gap-12 w-full max-w-full overflow-hidden">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
        className="glass-panel rounded-3xl p-8 md:p-12 lg:p-20 flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24"
      >
        <div className="flex-1 text-center lg:text-left space-y-6 w-full lg:w-auto relative z-10">
          <motion.h1 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight display-font text-text-main pt-2"
          >
            Hello, I'm <br/>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Hitesh Sharma</span>
          </motion.h1>
          
          <motion.p 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-lg md:text-xl text-text-main/70 max-w-2xl font-medium"
          >
            Junior AI Engineer | Full Stack Developer | Database Administrator
          </motion.p>
          
          <motion.p 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-text-main/60 max-w-xl leading-relaxed mx-auto lg:mx-0"
          >
            I build scalable web applications, engineer data-driven AI solutions, and manage robust database architectures with a focus on clean code and performance.
          </motion.p>
          
          <motion.div 
            variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { type: "spring", bounce: 0.4 } } }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <Link to="/contact" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg hover:shadow-primary/25 btn-animate">
              Contact Me <ArrowRight className="w-4 h-4" />
            </Link>
            <ResumeButton className="px-8" />
          </motion.div>
          
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="flex items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all btn-animate">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com/Hitesh47k" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all btn-animate">
              <Github className="w-5 h-5" />
            </a>
            <a href="mailto:hitesh444sharma@gmail.com" className="w-12 h-12 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all btn-animate">
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
        
        <div className="relative w-full max-w-[280px] md:max-w-[340px] lg:max-w-[420px] aspect-square shrink-0 flex justify-center items-center mt-4 lg:mt-0">
          <motion.div 
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { 
                opacity: 1, 
                scale: 1,
                y: [0, -10, 0],
                transition: {
                  opacity: { duration: 0.6 },
                  scale: { duration: 0.6 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }
              }
            }}
            className="w-full h-full relative group cursor-pointer"
          >
            {/* Animated glowing background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 group-hover:blur-2xl transition-all duration-700 animate-pulse"></div>
            
            {/* Subtle animated tech dots ring */}
            <div className="absolute inset-[-10%] rounded-full border border-white/5 animate-[spin_30s_linear_infinite] border-dashed"></div>
            <div className="absolute inset-[-5%] rounded-full border border-primary/20 animate-[spin_20s_linear_infinite_reverse] border-dotted"></div>

            {/* Profile Frame with Double Circular Border */}
            <div className="absolute inset-0 rounded-full border-[3px] border-transparent bg-gradient-to-br from-cyan-400/40 via-blue-500/40 to-transparent [mask-image:linear-gradient(white,white),linear-gradient(white,white)] [mask-clip:padding-box,border-box] [mask-composite:exclude] shadow-[0_0_30px_rgba(34,211,238,0.15)] group-hover:shadow-[0_0_50px_rgba(34,211,238,0.3)] transition-all duration-500"></div>
            
            {/* Glassmorphism Inner Container */}
            <div className="absolute inset-2 md:inset-3 rounded-full bg-black/5 dark:bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.04] btn-animate">
              {/* Profile Image */}
               <img 
                src="/Hitesh_news.jfif" 
                alt="Hitesh Sharma" 
                className="w-[calc(100%-12px)] h-[calc(100%-12px)] object-cover rounded-full border-2 border-surface/50 shadow-inner group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* About Me Section (Detailed) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel rounded-3xl p-8 md:p-12 card-hover"
      >
        <div className="text-sm font-semibold text-text-main/50 uppercase tracking-widest flex items-center gap-2 mb-8">
          <span className="text-xl">👋</span> Detailed About Me
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold display-font">Passionate about <span className="text-primary">building</span> and <span className="text-accent">scaling</span> digital products.</h3>
            
            <div className="space-y-4 text-text-main/70 leading-relaxed">
              <p>
                As a tech enthusiast with a multi-disciplinary background, I specialize in the intersection of Artificial Intelligence, Full Stack Web Development, and Database Administration.
              </p>
              <p>
                My professional journey started with a deep fascination for algorithms and data. Today, I build end-to-end solutions that are not only performant and scalable but also provide intuitive and engaging user experiences. I believe in writing clean, maintainable code and building robust architectures.
              </p>
              <p>
                Currently, I am working as a Junior Database Administrator at Superwave Communication, where I ensure data integrity and optimize critical queries, while also expanding my knowledge in Machine Learning and Python-based full-stack frameworks.
              </p>
            </div>
            
            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="bg-black/5 dark:bg-white/5 border border-glass-border p-4 rounded-2xl text-center card-hover">
                <div className="text-3xl font-black text-primary mb-1 display-font"><Counter value={2} />+</div>
                <div className="text-xs text-text-main/60 uppercase font-bold tracking-wider">Years Exp.</div>
              </div>
              <div className="bg-black/5 dark:bg-white/5 border border-glass-border p-4 rounded-2xl text-center card-hover">
                <div className="text-3xl font-black text-accent mb-1 display-font"><Counter value={15} />+</div>
                <div className="text-xs text-text-main/60 uppercase font-bold tracking-wider">Projects</div>
              </div>
            </div>
            
            <div className="pt-4">
              <ResumeButton className="w-full sm:w-auto px-8" />
            </div>
          </div>
          
          <div className="flex flex-col justify-center space-y-6">
            <div className="bg-black/5 dark:bg-white/5 border border-glass-border rounded-2xl p-6 relative overflow-hidden group card-hover">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Terminal className="w-24 h-24" />
              </div>
              <h4 className="font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><Terminal className="w-5 h-5 text-primary" /> Full Stack Focus</h4>
              <p className="text-sm text-text-main/70 relative z-10">Building responsive, accessible, and performant web applications using React, Node.js, Django, and modern CSS frameworks.</p>
            </div>
            
            <div className="bg-black/5 dark:bg-white/5 border border-glass-border rounded-2xl p-6 relative overflow-hidden group card-hover">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Layers className="w-24 h-24" />
              </div>
              <h4 className="font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><Layers className="w-5 h-5 text-accent" /> AI & Data Driven</h4>
              <p className="text-sm text-text-main/70 relative z-10">Implementing machine learning models, managing complex SQL/NoSQL databases, and ensuring scalable data architectures.</p>
            </div>
            
            <div className="bg-black/5 dark:bg-white/5 border border-glass-border rounded-2xl p-6 relative overflow-hidden group card-hover">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <BookOpen className="w-24 h-24" />
              </div>
              <h4 className="font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><BookOpen className="w-5 h-5 text-secondary" /> Continuous Learner</h4>
              <p className="text-sm text-text-main/70 relative z-10">Constantly exploring new technologies, participating in hackathons, and contributing to open-source and academic research.</p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
