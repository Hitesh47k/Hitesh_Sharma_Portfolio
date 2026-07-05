import { Moon, Sun, Menu, X, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import ResumeButton from './ResumeButton';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, setAuthModalOpen, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    // Check auth on mount
    useAuthStore.getState().checkAuth();
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Education', path: '/education' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Research Paper', path: '/research-paper' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel rounded-2xl px-6 py-4 flex justify-between items-center z-50 sticky top-4 mb-6 card-hover"
    >
      <Link to="/" className="flex items-center gap-3 shrink-0 group">
        <img 
          src="/Hitesh_news.jfif" 
          alt="Hitesh Sharma" 
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-primary/20 shadow-sm shadow-primary/10 object-cover transition-all duration-300 group-hover:scale-105 group-hover:border-primary/50 group-hover:shadow-primary/30 group-hover:shadow-md"
        />
        <span className="hidden sm:block text-xl font-black tracking-tight display-font text-text-main group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300">
          Hitesh Sharma
        </span>
      </Link>
      
      <div className="flex-1 hidden lg:flex items-center gap-3 xl:gap-5 text-sm font-medium flex-wrap justify-center mx-4">
        {navLinks.map((link) => (
          <NavLink 
            key={link.name} 
            to={link.path}
            className={({ isActive }) => 
              `relative transition-all duration-300 hover:text-primary hover:-translate-y-[2px] hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] ${isActive ? 'text-primary' : 'text-text-main/70'}`
            }
          >
            {({ isActive }) => (
              <>
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-2 lg:gap-3 shrink-0">
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate(user?.role === 'admin' ? '/admin' : '/dashboard')}
              className="px-3 py-1.5 hidden sm:flex items-center gap-2 rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all font-medium text-sm btn-animate"
            >
              <UserIcon className="w-4 h-4" /> 
              {user?.name?.split(' ')[0]}
            </button>
            <button 
              onClick={() => logout()}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl sm:rounded-lg bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 transition-all flex items-center gap-2 text-sm font-medium btn-animate"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setAuthModalOpen(true)}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-all shadow-lg hover:shadow-primary/25 btn-animate"
          >
            <LogIn className="w-4 h-4" />
            <span className="hidden sm:inline">Login</span>
          </button>
        )}

        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 hover:scale-105 active:scale-95 transition-all card-hover"
          aria-label="Toggle Dark Mode"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <button 
          className="lg:hidden p-2 rounded-xl bg-black/5 dark:bg-white/5 border border-glass-border hover:bg-black/10 dark:hover:bg-white/10 hover:scale-105 active:scale-95 transition-all card-hover"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 mt-2 p-4 glass-panel rounded-2xl flex flex-col gap-4 lg:hidden shadow-xl max-h-[80vh] overflow-y-auto card-hover"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <NavLink 
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) => 
                    `block px-4 py-2 rounded-xl transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-black/5 dark:hover:bg-white/5 text-text-main/80'}`
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: navLinks.length * 0.05 }}
              className="pt-4 mt-2 border-t border-glass-border flex flex-col gap-3"
            >
              {isAuthenticated ? (
                <>
                  <button onClick={() => { setIsMenuOpen(false); navigate(user?.role === 'admin' ? '/admin' : '/dashboard'); }} className="w-full px-4 py-3 bg-primary/10 text-primary border border-primary/20 rounded-xl font-medium flex items-center justify-center gap-2">
                    <UserIcon className="w-4 h-4" /> Dashboard
                  </button>
                  <button onClick={() => { setIsMenuOpen(false); logout(); }} className="w-full px-4 py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl font-medium flex items-center justify-center gap-2">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => { setIsMenuOpen(false); setAuthModalOpen(true); }}
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary/25 btn-animate"
                >
                  <LogIn className="w-4 h-4" /> Login
                </button>
              )}
              <ResumeButton className="w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
