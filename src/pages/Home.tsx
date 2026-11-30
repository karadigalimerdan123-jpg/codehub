import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, FolderOpen, Zap, ArrowRight, Sparkles, Code2, Cpu, Globe } from 'lucide-react';
import { lessons, categories, TOTAL_LESSONS } from '../data/lessons';

export default function Home() {
  const featuredLessons = lessons.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-violet-950/30 to-gray-900" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <Sparkles size={16} className="text-yellow-400" />
              <span className="text-sm text-gray-300">200+ Ders ile Kodlamayı Öğren</span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-violet-200 to-white bg-clip-text text-transparent">
                Kodlamanın
              </span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Geleceği Burada
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Arduino'dan Python'a, JavaScript'ten HTML/CSS'e kadar tüm kodlama becerilerini 
              öğren. Projelerini sergile, videolarını paylaş.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/lessons"
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl text-white font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-105"
              >
                <BookOpen size={20} />
                Derse Başla
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/projects"
                className="group flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-semibold hover:bg-white/10 transition-all duration-300"
              >
                <FolderOpen size={20} />
                Projeleri Gör
              </Link>
            </div>

            {/* Free Lessons CTA - Hero'da */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8"
            >
              <Link
                to="/lessons"
                className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 hover:border-green-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-green-300">10.000+ Ders - Tamamen Ücretsiz!</div>
                    <div className="text-xs text-green-400/70">Hiçbir kayıt veya ödeme gerekmez</div>
                  </div>
                  <ArrowRight size={16} className="text-green-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20"
          >
            {[
              { value: `${TOTAL_LESSONS.toLocaleString()}+`, label: 'Ders', icon: <BookOpen size={20} /> },
              { value: '5', label: 'Kategori', icon: <Zap size={20} /> },
              { value: '∞', label: 'Proje', icon: <FolderOpen size={20} /> },
              { value: '24/7', label: 'Erişim', icon: <Globe size={20} /> },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="text-violet-400 mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Öğrenme <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Kategorileri</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Arduino, Python, JavaScript, HTML/CSS ve genel programlama konularında uzmanlaş
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/lessons?category=${cat.name}`}
                  className="group block p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                    {cat.icon}
                  </div>
                  <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
                  <p className="text-sm text-gray-400">{cat.count.toLocaleString()} Ders</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Popüler <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Dersler</span>
              </h2>
              <p className="text-gray-400">En çok tercih edilen derslere göz at</p>
            </div>
            <Link to="/lessons" className="hidden sm:flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors">
              Tümünü Gör <ArrowRight size={18} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredLessons.map((lesson, i) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/lessons/${lesson.id}`}
                  className="group block p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      lesson.difficulty === 'Başlangıç' ? 'bg-green-500/10 text-green-400' :
                      lesson.difficulty === 'Orta' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-red-500/10 text-red-400'
                    }`}>
                      {lesson.difficulty}
                    </span>
                    <span className="px-2 py-1 rounded-lg text-xs font-medium bg-white/5 text-gray-400">
                      {lesson.duration}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-violet-300 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2">{lesson.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <Code2 size={14} />
                    <span>{lesson.category}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link to="/lessons" className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors">
              Tüm Dersleri Gör <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 border border-white/10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center">
              <Cpu className="mx-auto text-violet-400 mb-4" size={48} />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Kodlamaya Bugün Başla!
              </h2>
              <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                {TOTAL_LESSONS.toLocaleString()}+ ders ile Arduino'dan Python'a, JavaScript'ten web geliştirmeye kadar 
                her şeyi öğren. Projelerini paylaş ve topluluğa katıl.
              </p>
              <Link
                to="/lessons"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl text-white font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-105"
              >
                <Zap size={20} />
                Hemen Başla
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Free All Lessons Section */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-green-500/10 border border-green-500/20 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                  <Sparkles size={16} className="text-green-400" />
                  <span className="text-sm text-green-300">TAMAMEN ÜCRETSİZ</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  10.000+ Ders - Hepsi Ücretsiz!
                </h2>
                <p className="text-gray-300 max-w-xl mx-auto">
                  Arduino'dan Python'a, JavaScript'ten HTML/CSS'e kadar tüm kodlama derslerine 
                  sınırsız ve ücretsiz erişin. Hiçbir ücret yok, hiçbir kilit yok!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">{TOTAL_LESSONS.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Toplam Ders</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-bold text-white mb-1">5</div>
                  <div className="text-sm text-gray-400">Kategori</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">₺0</div>
                  <div className="text-sm text-gray-400">Tamamen Ücretsiz</div>
                </div>
              </div>

              <div className="text-center">
                <Link
                  to="/lessons"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl text-white font-bold shadow-xl shadow-green-500/25 hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
                >
                  <BookOpen size={20} />
                  Tüm Derslere Başla
                  <ArrowRight size={18} />
                </Link>
                <p className="text-sm text-gray-400 mt-4">
                  Hiçbir kayıt veya ödeme gerekmez. <span className="text-green-300">Hemen öğrenmeye başla!</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
