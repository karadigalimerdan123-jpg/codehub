import { Code2, Heart, Github, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900/50 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <Code2 className="text-white" size={22} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                CodeHub
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Arduino'dan Python'a, JavaScript'ten HTML/CSS'e kadar tüm kodlama becerilerini 
              öğrenmek için 200+ ders ve projelerini sergileyebileceğin platform.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">Ana Sayfa</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-white text-sm transition-colors">Projeler</Link></li>
              <li><Link to="/lessons" className="text-gray-400 hover:text-white text-sm transition-colors">Dersler</Link></li>
              <li><Link to="/membership" className="text-green-400 hover:text-green-300 text-sm transition-colors font-medium">✨ 10.000+ Ücretsiz Ders</Link></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-white text-sm transition-colors">Yönetici Paneli</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Kategoriler</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-400 text-sm">🔌 Arduino</span></li>
              <li><span className="text-gray-400 text-sm">🐍 Python</span></li>
              <li><span className="text-gray-400 text-sm">⚡ JavaScript</span></li>
              <li><span className="text-gray-400 text-sm">🎨 HTML/CSS</span></li>
              <li><span className="text-gray-400 text-sm">🧠 Genel Programlama</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 CodeHub. Tüm hakları saklıdır.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> by CodeHub Team
          </p>
        </div>
      </div>
    </footer>
  );
}
