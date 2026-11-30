import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function FloatingPlusButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 100 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link
        to="/lessons"
        className="relative group"
      >
        {/* Outer glow rings */}
        <div className="absolute -inset-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity animate-pulse" />
        <div className="absolute -inset-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
        
        {/* Main button */}
        <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-green-400 via-emerald-500 to-green-600 flex items-center justify-center shadow-2xl shadow-green-500/50 group-hover:scale-110 transition-transform duration-300">
          <Sparkles size={28} className="text-white" />
          
          {/* Shine effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 px-4 py-2 rounded-xl bg-gray-900 border border-green-500/30 text-sm font-medium text-green-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          10.000+ Ücretsiz Ders!
          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-green-500/30" />
        </div>

        {/* Notification badge */}
        <div className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full bg-green-500 border-2 border-gray-950 flex items-center justify-center animate-bounce">
          <span className="text-[10px] font-bold text-white">FREE</span>
        </div>
      </Link>
    </motion.div>
  );
}
