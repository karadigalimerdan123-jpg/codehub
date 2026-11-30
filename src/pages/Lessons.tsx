import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, BookOpen, Clock, ChevronRight, X, Sparkles } from 'lucide-react';
import { lessons, categories, TOTAL_LESSONS } from '../data/lessons';

export default function Lessons() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Tümü';
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState('Tümü');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(100);

  const filteredLessons = useMemo(() => {
    return lessons.filter(lesson => {
      const matchesSearch = lesson.title.toLowerCase().includes(search.toLowerCase()) ||
                           lesson.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Tümü' || lesson.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'Tümü' || lesson.difficulty === selectedDifficulty;
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [search, selectedCategory, selectedDifficulty]);

  const difficulties = ['Tümü', 'Başlangıç', 'Orta', 'İleri'];
  const allCategories = ['Tümü', ...categories.map(c => c.name)];

  const loadMore = () => {
    setVisibleCount(prev => prev + 100);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <Sparkles size={16} className="text-green-400" />
            <span className="text-sm text-green-300">TAMAMEN ÜCRETSİZ • {TOTAL_LESSONS.toLocaleString()}+ Ders</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Kodlama <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Dersleri</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Arduino, Python, JavaScript, HTML/CSS ve genel programlama konularında {TOTAL_LESSONS.toLocaleString()}+ ücretsiz ders
          </p>
          
          {/* Free Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20"
          >
            <span className="text-sm text-green-300">✓ Tüm dersler ücretsiz - Kayıt gerektirmez!</span>
          </motion.div>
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
                placeholder={`${TOTAL_LESSONS.toLocaleString()}+ ders arasında ara...`}
                value={search}
                onChange={(e) => { setSearch(e.target.value); setVisibleCount(100); }}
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
                      onClick={() => { setSelectedCategory(cat); setVisibleCount(100); }}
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
                      onClick={() => { setSelectedDifficulty(diff); setVisibleCount(100); }}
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
            </motion.div>
          )}
        </motion.div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            {filteredLessons.length.toLocaleString()} ders bulundu
          </div>
          <div className="text-sm text-green-400 flex items-center gap-1">
            <Sparkles size={14} />
            Hepsi ücretsiz!
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredLessons.slice(0, visibleCount).map((lesson, i) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.01, 0.3) }}
            >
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
                  <span className="px-2 py-0.5 rounded-md text-xs bg-green-500/10 text-green-400">
                    Ücretsiz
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
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        {filteredLessons.length > visibleCount && (
          <div className="mt-8 text-center">
            <button
              onClick={loadMore}
              className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all font-medium"
            >
              Daha Fazla Göster ({(filteredLessons.length - visibleCount).toLocaleString()} ders daha)
            </button>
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
