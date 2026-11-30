import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Check, Sparkles, Zap, Gift, Crown, ArrowRight } from 'lucide-react';
import { TOTAL_LESSONS } from '../data/lessons';

export default function Membership() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <Sparkles size={16} className="text-green-400" />
            <span className="text-sm text-green-300">TAMAMEN ÜCRETSİZ</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-green-300 via-emerald-300 to-green-400 bg-clip-text text-transparent">
              Tüm Dersler Ücretsiz!
            </span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {TOTAL_LESSONS.toLocaleString()}+ dersin tamamına ücretsiz erişin. Hiçbir ücret yok, hiçbir kilit yok, hiçbir kayıt gerektirmez!
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
        >
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">{TOTAL_LESSONS.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Toplam Ders</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-3xl font-bold text-white mb-1">5</div>
            <div className="text-sm text-gray-400">Kategori</div>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">₺0</div>
            <div className="text-sm text-green-300/70">Tamamen Ücretsiz</div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="p-8 rounded-3xl bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-green-500/10 border border-green-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/25">
                  <Gift size={32} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Neden Ücretsiz?
                </h2>
                <p className="text-gray-300 max-w-xl mx-auto">
                  Kodlama herkes için erişilebilir olmalı. Bu yüzden tüm derslerimizi tamamen ücretsiz sunuyoruz. 
                  Hiçbir gizli ücret, hiçbir kilitli içerik yok!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: <Check size={20} />, title: 'Sınırsız Erişim', desc: 'Tüm derslere istediğiniz zaman erişin' },
                  { icon: <Check size={20} />, title: 'Kayıt Gerektirmez', desc: 'Hesap oluşturmanıza gerek yok' },
                  { icon: <Check size={20} />, title: 'Güncel İçerikler', desc: 'Sürekli eklenen yeni dersler' },
                  { icon: <Check size={20} />, title: 'Tüm Seviyeler', desc: 'Başlangıçtan ileri seviyeye' },
                  { icon: <Check size={20} />, title: 'Pratik Projeler', desc: 'Gerçek dünya örnekleri' },
                  { icon: <Check size={20} />, title: 'Topluluk Desteği', desc: 'Birlikte öğrenin' },
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5">
                    <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link
                  to="/lessons"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl text-white font-bold shadow-xl shadow-green-500/25 hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
                >
                  <BookOpen size={20} />
                  Hemen Öğrenmeye Başla
                  <ArrowRight size={18} />
                </Link>
                <p className="text-sm text-gray-400 mt-4">
                  Hiçbir kredi kartı gerekmez. <span className="text-green-300">Anında erişim!</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white text-center mb-8">Mevcut Kategoriler</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: 'Arduino', icon: '🔌', color: 'from-teal-500 to-cyan-500', count: '2000+' },
              { name: 'Python', icon: '🐍', color: 'from-yellow-500 to-green-500', count: '2000+' },
              { name: 'JavaScript', icon: '⚡', color: 'from-yellow-400 to-orange-500', count: '2000+' },
              { name: 'HTML/CSS', icon: '🎨', color: 'from-purple-500 to-pink-500', count: '1500+' },
              { name: 'Genel', icon: '🧠', color: 'from-blue-500 to-indigo-500', count: '2500+' },
            ].map((cat, i) => (
              <Link
                key={cat.name}
                to={`/lessons?category=${cat.name}`}
                className="group block p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
                <p className="text-sm text-green-400">{cat.count} Ücretsiz Ders</p>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
            <Crown className="mx-auto text-amber-400 mb-4" size={48} />
            <h2 className="text-2xl font-bold text-white mb-4">
              Kodlama Yolculuğunuz Başlasın!
            </h2>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              {TOTAL_LESSONS.toLocaleString()}+ ücretsiz ders ile Arduino'dan Python'a, JavaScript'ten HTML/CSS'e kadar 
              her şeyi öğrenin. Başlamak için tek yapmanız gereken bir kategori seçmek!
            </p>
            <Link
              to="/lessons"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl text-white font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-105"
            >
              <Zap size={20} />
              Tüm Dersleri Gör
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
