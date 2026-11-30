import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Check, X, Sparkles, Zap, Star, Gift, Tag, Lock, Unlock, ArrowRight } from 'lucide-react';
import { useMembership } from '../context/MembershipContext';
import { TOTAL_LESSONS, FREE_LESSONS_COUNT, PLUS_LESSONS_COUNT } from '../data/lessons';

export default function Membership() {
  const { isPlus, activatePlus, deactivatePlus, discountApplied, applyDiscountCode, discountMessage } = useMembership();
  const [discountCode, setDiscountCode] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [originalPrice] = useState(299);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const success = applyDiscountCode(discountCode);
    if (success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  };

  const handleBuyPlus = () => {
    activatePlus();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 mb-6">
            <Crown size={16} className="text-amber-400" />
            <span className="text-sm text-amber-300">CodeHub Plus</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Plus Üyelik
            </span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {TOTAL_LESSONS.toLocaleString()}+ dersin tamamına erişin, özel içerikleri açın ve kodlama yolculuğunuzu hızlandırın!
          </p>
        </motion.div>

        {/* Success Message */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-2xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check size={18} className="text-green-400" />
                </div>
                <span className="text-green-300 font-medium">Plus üyelik aktif! Tüm derslere erişiminiz var.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
        >
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-3xl font-bold text-white mb-1">{TOTAL_LESSONS.toLocaleString()}+</div>
            <div className="text-sm text-gray-400">Toplam Ders</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">{FREE_LESSONS_COUNT}</div>
            <div className="text-sm text-gray-400">Ücretsiz Ders</div>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 text-center">
            <div className="text-3xl font-bold text-amber-400 mb-1">{PLUS_LESSONS_COUNT.toLocaleString()}+</div>
            <div className="text-sm text-amber-300/70">Plus Özel Ders</div>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Free Plan */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gray-700 flex items-center justify-center">
                <Star size={24} className="text-gray-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Ücretsiz Plan</h3>
                <p className="text-sm text-gray-400">Temel erişim</p>
              </div>
            </div>
            
            <div className="mb-6">
              <span className="text-4xl font-bold text-white">₺0</span>
              <span className="text-gray-400 ml-2">/ay</span>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-gray-300">
                <Check size={18} className="text-green-400" />
                <span>{FREE_LESSONS_COUNT} ücretsiz ders</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Check size={18} className="text-green-400" />
                <span>Temel kategoriler</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Check size={18} className="text-green-400" />
                <span>Topluluk erişimi</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <X size={18} className="text-gray-600" />
                <span>Plus özel dersler</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <X size={18} className="text-gray-600" />
                <span>Sertifika</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <X size={18} className="text-gray-600" />
                <span>Özel projeler</span>
              </li>
            </ul>

            <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 font-medium cursor-default">
              Mevcut Plan
            </button>
          </motion.div>

          {/* Plus Plan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-amber-500/10 border border-amber-500/30 overflow-hidden"
          >
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl" />
            
            {/* Badge */}
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-xs font-bold text-black">
              EN POPÜLER
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
                  <Crown size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">CodeHub Plus</h3>
                  <p className="text-sm text-amber-300/70">Tam erişim</p>
                </div>
              </div>
              
              <div className="mb-6">
                {discountApplied ? (
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-green-400">₺0</span>
                    <span className="text-lg text-gray-500 line-through">₺{originalPrice}</span>
                    <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-400 text-sm">%100 İndirim</span>
                  </div>
                ) : (
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-white">₺{originalPrice}</span>
                    <span className="text-gray-400">/ay</span>
                  </div>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span><strong className="text-white">{TOTAL_LESSONS.toLocaleString()}+</strong> dersin tamamı</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span><strong className="text-white">{PLUS_LESSONS_COUNT.toLocaleString()}+</strong> Plus özel ders</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span>İleri seviye projeler</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span>Sertifika programı</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span>Özel video içerikler</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span>Öncelikli destek</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Check size={18} className="text-amber-400" />
                  <span>Tüm güncellemeler</span>
                </li>
              </ul>

              {isPlus ? (
                <div className="space-y-3">
                  <div className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400 font-semibold text-center flex items-center justify-center gap-2">
                    <Crown size={18} />
                    Plus Üyesiniz!
                  </div>
                  <button
                    onClick={deactivatePlus}
                    className="w-full py-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 text-sm hover:text-red-400 hover:border-red-500/20 transition-all"
                  >
                    Üyelikten Çık
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleBuyPlus}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/50 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Zap size={20} />
                  {discountApplied ? 'Ücretsiz Aktifleştir' : 'Plus Üye Ol'}
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Discount Code Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
                  <Tag size={20} className="text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">İndirim Kodu</h3>
                  <p className="text-sm text-gray-400">Kodunuz varsa burada kullanın</p>
                </div>
              </div>

              <form onSubmit={handleApplyCode} className="flex gap-3">
                <div className="relative flex-1">
                  <Gift size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder="İndirim kodunuzu girin..."
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 transition-all hover:scale-[1.02]"
                >
                  Uygula
                </button>
              </form>

              {discountMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 p-3 rounded-xl text-sm flex items-center gap-2 ${
                    discountApplied 
                      ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
                      : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}
                >
                  {discountApplied ? <Check size={16} /> : <X size={16} />}
                  {discountMessage}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-white text-center mb-8">Plus ile Neler Kazanırsınız?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: <Unlock size={24} />, title: '5000+ Ders', desc: 'Tüm derslere sınırsız erişim' },
              { icon: <Sparkles size={24} />, title: 'Özel İçerikler', desc: 'Sadece Plus üyeler için içerikler' },
              { icon: <Zap size={24} />, title: 'Hızlı Öğrenme', desc: 'Yapılandırılmış öğrenme yolları' },
              { icon: <Star size={24} />, title: 'Sertifika', desc: 'Tamamlama sertifikaları kazanın' },
              { icon: <Gift size={24} />, title: 'Özel Projeler', desc: 'Gerçek dünya projeleri' },
              { icon: <Crown size={24} />, title: 'Öncelikli Destek', desc: '7/24 öncelikli yardım' },
            ].map((feature, i) => (
              <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/20 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
