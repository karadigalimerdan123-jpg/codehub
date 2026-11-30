import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink, Clock, User, Video, FolderOpen } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  category: string;
  date: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('codehub_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
  }, []);

  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?\s]+)/);
    return match ? match[1] : null;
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
            <FolderOpen size={16} className="text-violet-400" />
            <span className="text-sm text-violet-300">Projelerim</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Video <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Projeler</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Yönetici tarafından eklenen proje videolarını burada izleyebilir ve inceleyebilirsin.
          </p>
        </motion.div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
              <Video size={32} className="text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Henüz Proje Eklenmemiş</h3>
            <p className="text-gray-400">Yönetici panelinden proje ekleyerek başlayın.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => {
              const youtubeId = getYouTubeId(project.videoUrl);
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-violet-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/5"
                >
                  {/* Video Thumbnail */}
                  <div className="relative aspect-video bg-gray-800 overflow-hidden">
                    {youtubeId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${youtubeId}`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={project.title}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Play size={48} className="text-gray-600" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-xs text-white">
                      {project.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={12} />
                        <span>Yönetici</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
