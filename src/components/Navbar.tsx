import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, BookOpen, FolderOpen, Shield, Home, Crown } from 'lucide-react';
import { useMembership } from '../context/MembershipContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isPlus } = useMembership();

  const links = [
    { to: '/', label: 'Ana Sayfa', icon: <Home size={18} /> },
    { to: '/projects', label: 'Projeler', icon: <FolderOpen size={18} /> },
    { to: '/lessons', label: 'Dersler', icon: <BookOpen size={18} /> },
    { to: '/membership', label: 'Plus', icon: <Crown size={18} />, isPlus: true },
    { to: '/admin', label: 'Yönetici', icon: <Shield size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/50 transition-shadow">
              <Code2 className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              CodeHub
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isPlusLink = (link as any).isPlus;
              
              if (isPlusLink) {
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="relative group ml-1"
                  >
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl blur opacity-40 group-hover:opacity-70 transition-opacity animate-pulse" />
                    <div className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105 ${
                      isActive(link.to) ? 'ring-2 ring-amber-300/50' : ''
                    }`}>
                      <Crown size={16} />
                      <span>{isPlus ? 'Plus Aktif' : 'Plus'}</span>
                      {isPlus && (
                        <span className="w-2 h-2 rounded-full bg-green-600 border border-green-800 animate-pulse" />
                      )}
                    </div>
                  </Link>
                );
              }
              
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive(link.to)
                      ? 'bg-white/10 text-white shadow-lg shadow-violet-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-900/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-3 space-y-1">
              {links.map((link) => {
                const isPlusLink = (link as any).isPlus;
                
                if (isPlusLink) {
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-500 to-yellow-500 text-black mt-1"
                    >
                      <Crown size={18} />
                      {isPlus ? 'Plus Aktif ✓' : 'Plus Üye Ol'}
                      {isPlus && <span className="ml-auto text-xs bg-green-500/30 text-green-200 px-2 py-0.5 rounded-full">Aktif</span>}
                    </Link>
                  );
                }
                
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.to)
                        ? 'bg-white/10 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
