import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export default function CallButton() {
  const phoneNumber = "917818027650";

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex items-center justify-center group floating-btn">
      {/* Tooltip */}
      <div className="hidden md:block absolute left-full ml-4 bg-surface backdrop-blur-md border border-glass-border px-3 py-1.5 rounded-lg text-sm font-medium text-text-main opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg">
        Call Me
      </div>
      
      <motion.a
        href={`tel:+${phoneNumber}`}
        className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.23)] transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Call Hitesh Sharma"
      >
        <div className="absolute inset-0 rounded-full border-2 border-blue-500 animate-pulse opacity-50 scale-110"></div>
        <Phone className="w-6 h-6 relative z-10" />
      </motion.a>
    </div>
  );
}
