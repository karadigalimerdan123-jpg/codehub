import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, BookOpen, Code2, ChevronLeft, ChevronRight, Lock, Crown } from 'lucide-react';
import { lessons } from '../data/lessons';
import { useMembership } from '../context/MembershipContext';

export default function LessonDetail() {
  const { id } = useParams();
  const { isPlus } = useMembership();
  const lesson = lessons.find(l => l.id === Number(id));
  const isLocked = lesson?.isPlus && !isPlus;
  
  if (!lesson) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Ders Bulunamadı</h2>
          <Link to="/lessons" className="text-violet-400 hover:text-violet-300">← Derslere Dön</Link>
        </div>
      </div>
    );
  }

  const prevLesson = lessons.find(l => l.id === lesson.id - 1);
  const nextLesson = lessons.find(l => l.id === lesson.id + 1);

  const categoryColors: Record<string, string> = {
    'Arduino': 'from-teal-500 to-cyan-500',
    'Python': 'from-yellow-500 to-green-500',
    'JavaScript': 'from-yellow-400 to-orange-500',
    'HTML/CSS': 'from-purple-500 to-pink-500',
    'Genel': 'from-blue-500 to-indigo-500',
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/lessons" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={18} />
          Tüm Derslere Dön
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Lesson Header */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 mb-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-lg text-xs font-medium bg-gradient-to-r ${categoryColors[lesson.category] || 'from-gray-500 to-gray-600'} text-white`}>
                {lesson.category}
              </span>
              <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                lesson.difficulty === 'Başlangıç' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                lesson.difficulty === 'Orta' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {lesson.difficulty}
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
                Ders #{lesson.id}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {lesson.title}
            </h1>

            <p className="text-gray-300 text-lg mb-6">
              {lesson.description}
            </p>

            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{lesson.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen size={16} />
                <span>{lesson.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 size={16} />
                <span>Pratik Ders</span>
              </div>
            </div>
          </div>

          {/* Plus Lock Notice */}
          {isLocked && (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <Lock size={24} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Bu Ders Plus Üyelere Özeldir</h3>
                  <p className="text-gray-300 text-sm mb-3">Bu derse erişmek için Plus üyeliğe ihtiyacınız var. İndirim kodunuz varsa ücretsiz aktif edebilirsiniz!</p>
                  <Link
                    to="/membership"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-semibold text-sm hover:scale-105 transition-transform"
                  >
                    <Crown size={16} />
                    Plus Üye Ol
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Lesson Content Placeholder */}
          <div className={`p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 mb-6 ${isLocked ? 'opacity-40 pointer-events-none' : ''}`}>
            <h2 className="text-xl font-bold text-white mb-4">Ders İçeriği</h2>
            <div className="space-y-4 text-gray-300">
              <p>Bu derste <strong className="text-white">{lesson.title}</strong> konusunu detaylı olarak öğreneceksiniz.</p>
              <div className="p-4 rounded-xl bg-violet-500/5 border border-violet-500/10">
                <h3 className="text-violet-300 font-medium mb-2">📋 Bu Derste Neler Öğreneceksiniz?</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">✓</span>
                    <span>{lesson.title} temellerini kavrayacaksınız</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">✓</span>
                    <span>Pratik örnekler ile pekiştireceksiniz</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">✓</span>
                    <span>Gerçek dünya projelerinde kullanımını öğreneceksiniz</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">✓</span>
                    <span>İleri seviye konulara geçiş yapabileceksiniz</span>
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                <h3 className="text-cyan-300 font-medium mb-2">💡 İpuçları</h3>
                <p className="text-sm text-gray-400">
                  Bu dersi en iyi şekilde anlamak için önceki dersleri tamamladığınızdan emin olun. 
                  Pratik yapmak için kodları kendi bilgisayarınızda çalıştırmayı unutmayın!
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4">
            {prevLesson ? (
              <Link
                to={`/lessons/${prevLesson.id}`}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all group"
              >
                <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <div className="text-sm">
                  <div className="text-xs text-gray-500">Önceki</div>
                  <div className="font-medium max-w-[150px] truncate">{prevLesson.title}</div>
                </div>
              </Link>
            ) : <div />}
            
            {nextLesson ? (
              <Link
                to={`/lessons/${nextLesson.id}`}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all group text-right"
              >
                <div className="text-sm">
                  <div className="text-xs text-gray-500">Sonraki</div>
                  <div className="font-medium max-w-[150px] truncate">{nextLesson.title}</div>
                </div>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : <div />}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
