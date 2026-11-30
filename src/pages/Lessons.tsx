import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, BookOpen, Clock, ChevronRight, X, Lock, Crown, Sparkles } from 'lucide-react';
import { lessons, categories, TOTAL_LESSONS } from '../data/lessons';
import { useMembership } from '../context/MembershipContext';

export default function Lessons() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Tümü';
  const { isPlus } = useMembership();
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState('Tümü');
  const [showFilters, setShowFilters] = useState(false);
  const [showPlusOnly, setShowPlusOnly] = useState(false);

  const filteredLessons = useMemo(() => {
    return lessons.filter(lesson => {
      const matchesSearch = lesson.title.toLowerCase().includes(search.toLowerCase()) ||
                           lesson.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Tümü' || lesson.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'Tümü' || lesson.difficulty === selectedDifficulty;
      const matchesPlus = !showPlusOnly || lesson.isPlus;
      return matchesSearch && matchesCategory && matchesDifficulty && matchesPlus;
    });
  }, [search, selectedCategory, selectedDifficulty, showPlusOnly]);

  const difficulties = ['Tümü', 'Başlangıç', 'Orta', 'İleri'];
  const allCategories = ['Tümü', ...categories.map(c => c.name)];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
            <BookOpen size={16} className="text-violet-400" />
            <span className="text-sm text-violet-300">{TOTAL_LESSONS.toLocaleString()}+ Ders</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Kodlama <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Dersleri</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Arduino, Python, JavaScript, HTML/CSS ve genel programlama konularında {TOTAL_LESSONS.toLocaleString()}+ ders
          </p>
          
          {/* Plus Badge */}
          {isPlus && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20"
            >
              <Crown size={14} className="text-amber-400" />
              <span className="text-sm text-amber-300">Plus Üye - Tüm Derslere Erişiminiz Var!</span>
            </motion.div>
          )}
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Ders ara... (5000+ ders arasında)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  <X size={16} />
                </button>
              )}
            </div>
            
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition-all ${
                showFilters ? 'bg-violet-500/10 border-violet-500/30 text-violet-300' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <Filter size={18} />
              Filtrele
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4"
            >
              {/* Category Filter */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Kategori</label>
                <div className="flex flex-wrap gap-2">
                  {allCategories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        selectedCategory === cat
                          ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                          : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Zorluk</label>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map(diff => (
                    <button
                      key={diff}
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        selectedDifficulty === diff
                          ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                          : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Plus Filter */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Üyelik</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setShowPlusOnly(false)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      !showPlusOnly
                        ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                        : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Tümü
                  </button>
                  <button
                    onClick={() => setShowPlusOnly(true)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
                      showPlusOnly
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Crown size={12} />
                    Sadece Plus
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            {filteredLessons.length.toLocaleString()} ders gösteriliyor
          </div>
          {!isPlus && (
            <Link to="/membership" className="flex items-center gap-1 text-sm text-amber-400 hover:text-amber-300 transition-colors">
              <Sparkles size={14} />
              Plus ile tümünü aç
            </Link>
          )}
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredLessons.slice(0, 100).map((lesson, i) => {
            const isLocked = lesson.isPlus && !isPlus;
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.5) }}
              >
                {isLocked ? (
                  <div className="group block p-5 rounded-2xl bg-white/5 border border-white/10 h-full relative overflow-hidden">
                    {/* Lock overlay */}
                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-[1px] flex items-center justify-center z-10 rounded-2xl">
                      <div className="text-center">
                        <Lock size={24} className="mx-auto text-amber-400 mb-2" />
                        <Link to="/membership" className="text-xs text-amber-300 hover:text-amber-200 font-medium">
                          Plus ile aç →
                        </Link>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                        lesson.difficulty === 'Başlangıç' ? 'bg-green-500/10 text-green-400' :
                        lesson.difficulty === 'Orta' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {lesson.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-xs bg-amber-500/10 text-amber-400 flex items-center gap-1">
                        <Crown size={10} />
                        Plus
                      </span>
                    </div>
                    
                    <h3 className="text-white/50 font-medium mb-2 text-sm leading-snug">
                      {lesson.title}
                    </h3>
                    
                    <p className="text-xs text-gray-600 line-clamp-2 mb-3">{lesson.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <Clock size={12} />
                        <span>{lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="group block p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5 h-full"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                        lesson.difficulty === 'Başlangıç' ? 'bg-green-500/10 text-green-400' :
                        lesson.difficulty === 'Orta' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {lesson.difficulty}
                      </span>
                      {lesson.isPlus && (
                        <span className="px-2 py-0.5 rounded-md text-xs bg-amber-500/10 text-amber-400 flex items-center gap-1">
                          <Crown size={10} />
                          Plus
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md text-xs bg-white/5 text-gray-500">
                        #{lesson.id}
                      </span>
                    </div>
                    
                    <h3 className="text-white font-medium mb-2 group-hover:text-violet-300 transition-colors text-sm leading-snug">
                      {lesson.title}
                    </h3>
                    
                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">{lesson.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock size={12} />
                        <span>{lesson.duration}</span>
                      </div>
                      <ChevronRight size={14} className="text-gray-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Show more indicator */}
        {filteredLessons.length > 100 && (
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              İlk 100 ders gösteriliyor. Arama yaparak daha fazla ders bulabilirsiniz.
            </p>
            <p className="text-amber-400 text-sm mt-2 flex items-center justify-center gap-1">
              <Crown size={14} />
              {filteredLessons.filter(l => l.isPlus).length.toLocaleString()}+ Plus ders mevcut
            </p>
          </div>
        )}

        {filteredLessons.length === 0 && (
          <div className="text-center py-20">
            <BookOpen size={48} className="mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Sonuç Bulunamadı</h3>
            <p className="text-gray-400">Farklı bir arama terimi veya filtre deneyin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
