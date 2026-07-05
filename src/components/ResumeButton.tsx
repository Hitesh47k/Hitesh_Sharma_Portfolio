import { Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface ResumeButtonProps {
  className?: string;
  text?: string;
}

export default function ResumeButton({ className = "", text = "Download Resume" }: ResumeButtonProps) {
  const [ripple, setRipple] = useState(false);

  const handleClick = () => {
    setRipple(true);
    setTimeout(() => setRipple(false), 500);
  };

  return (
    <motion.a
      href="/HITESH_SHARMA_Resumes.pdf"
      download="HITESH_SHARMA_Resumes.pdf"
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden group flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-primary/25 border border-glass-border bg-white/5 hover:border-primary/50 ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10"></div>
      
      {ripple && (
        <motion.div
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute w-full h-full bg-primary/30 rounded-full origin-center pointer-events-none"
        />
      )}

      <Download className="w-4 h-4 text-text-main group-hover:text-primary transition-colors duration-300 relative z-10" /> 
      <span className="text-text-main group-hover:text-primary transition-colors duration-300 relative z-10">{text}</span>
    </motion.a>
  );
}
