import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, LogOut, Plus, Trash2, Video, FolderOpen, Eye, Edit, X, Check, AlertCircle } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  category: string;
  date: string;
}

const ADMIN_PASSWORD = '121asa121';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    category: 'Arduino',
  });

  useEffect(() => {
    const saved = localStorage.getItem('codehub_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
    const auth = sessionStorage.getItem('codehub_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('codehub_admin_auth', 'true');
      setError('');
    } else {
      setError('Hatalı şifre! Lütfen tekrar deneyin.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('codehub_admin_auth');
    setPassword('');
  };

  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem('codehub_projects', JSON.stringify(newProjects));
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.videoUrl) return;

    const newProject: Project = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      videoUrl: formData.videoUrl,
      thumbnail: '',
      category: formData.category,
      date: new Date().toLocaleDateString('tr-TR'),
    };

    saveProjects([newProject, ...projects]);
    setFormData({ title: '', description: '', videoUrl: '', category: 'Arduino' });
    setShowAddForm(false);
  };

  const handleEditProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) return;

    const updated = projects.map(p => 
      p.id === editingId 
        ? { ...p, title: formData.title, description: formData.description, videoUrl: formData.videoUrl, category: formData.category }
        : p
    );
    saveProjects(updated);
    setEditingId(null);
    setFormData({ title: '', description: '', videoUrl: '', category: 'Arduino' });
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Bu projeyi silmek istediğinize emin misiniz?')) {
      saveProjects(projects.filter(p => p.id !== id));
    }
  };

  const startEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      videoUrl: project.videoUrl,
      category: project.category,
    });
    setShowAddForm(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ title: '', description: '', videoUrl: '', category: 'Arduino' });
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md mx-4"
        >
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-violet-500/25">
                <Shield className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Yönetici Girişi</h2>
              <p className="text-gray-400 text-sm">Projeleri yönetmek için giriş yapın</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm text-gray-300 mb-2 block">Şifre</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    placeholder="Şifrenizi girin..."
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  <AlertCircle size={16} />
                  {error}
                </motion.div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-[1.02]"
              >
                Giriş Yap
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // Admin Panel
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <Shield className="text-white" size={20} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Yönetici Paneli</h1>
            </div>
            <p className="text-gray-400">Projeleri yönetin, video ekleyin ve düzenleyin</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
          >
            <LogOut size={16} />
            Çıkış Yap
          </button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
                <Video size={20} className="text-violet-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{projects.length}</div>
                <div className="text-sm text-gray-400">Toplam Proje</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <FolderOpen size={20} className="text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{new Set(projects.map(p => p.category)).size}</div>
                <div className="text-sm text-gray-400">Kategori</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                <Eye size={20} className="text-cyan-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">
                  {projects.length > 0 ? projects[0]?.date : '-'}
                </div>
                <div className="text-sm text-gray-400">Son Ekleme</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Add Project Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          {!showAddForm && !editingId && (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <Plus size={18} />
              Yeni Proje Ekle
            </button>
          )}
        </motion.div>

        {/* Add/Edit Form */}
        <AnimatePresence>
          {(showAddForm || editingId) && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              className="mb-8"
            >
              <div className="p-6 rounded-2xl bg-white/5 border border-violet-500/20">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">
                    {editingId ? 'Projeyi Düzenle' : 'Yeni Proje Ekle'}
                  </h3>
                  <button
                    onClick={() => { setShowAddForm(false); cancelEdit(); }}
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={editingId ? handleEditProject : handleAddProject} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-300 mb-2 block">Proje Başlığı *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Proje başlığını girin..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-300 mb-2 block">Kategori</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
                      >
                        <option value="Arduino" className="bg-gray-900">Arduino</option>
                        <option value="Python" className="bg-gray-900">Python</option>
                        <option value="JavaScript" className="bg-gray-900">JavaScript</option>
                        <option value="HTML/CSS" className="bg-gray-900">HTML/CSS</option>
                        <option value="Genel" className="bg-gray-900">Genel</option>
                        <option value="Robotik" className="bg-gray-900">Robotik</option>
                        <option value="IoT" className="bg-gray-900">IoT</option>
                        <option value="Web" className="bg-gray-900">Web</option>
                        <option value="Mobil" className="bg-gray-900">Mobil</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-300 mb-2 block">Video URL (YouTube) *</label>
                    <input
                      type="url"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-300 mb-2 block">Açıklama</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Proje açıklamasını girin..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 transition-all"
                    >
                      <Check size={18} />
                      {editingId ? 'Güncelle' : 'Kaydet'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowAddForm(false); cancelEdit(); }}
                      className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-all"
                    >
                      İptal
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl font-bold text-white mb-4">Projelerim ({projects.length})</h2>
          
          {projects.length === 0 ? (
            <div className="text-center py-16 rounded-2xl bg-white/5 border border-white/10">
              <Video size={48} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Henüz Proje Yok</h3>
              <p className="text-gray-400">Yukarıdaki butona tıklayarak ilk projenizi ekleyin.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    {/* Thumbnail */}
                    <div className="w-full sm:w-48 h-28 rounded-xl bg-gray-800 overflow-hidden flex-shrink-0">
                      {project.videoUrl.includes('youtube') ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${project.videoUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?\s]+)/)?.[1] || ''}`}
                          className="w-full h-full"
                          title={project.title}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Video size={24} className="text-gray-600" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-xs bg-violet-500/10 text-violet-400">
                          {project.category}
                        </span>
                        <span className="text-xs text-gray-500">{project.date}</span>
                      </div>
                      <h3 className="text-white font-semibold mb-1 truncate">{project.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2">{project.description}</p>
                      <p className="text-xs text-gray-500 mt-2 truncate">🔗 {project.videoUrl}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => startEdit(project)}
                        className="p-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                        title="Düzenle"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                        title="Sil"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
