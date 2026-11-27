import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  FileText,
  Film,
  SlidersHorizontal,
  Wrench,
  X,
} from 'lucide-react';
import { VideoProject } from '../types/media';
import { CustomVideoPlayer } from './CustomVideoPlayer';

interface VideoModalProps {
  project: VideoProject | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose }) => {
  const [seekRequest, setSeekRequest] = useState<{
    time: number;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    setSeekRequest(null);
  }, [project?.id]);

  const jumpToScene = (timestamp: number) => {
    setSeekRequest((prev) => ({
      time: timestamp,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Projeto: ${project.title}`}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/55 backdrop-blur-sm p-3 sm:p-6"
        >
          <div className="mx-auto flex min-h-full max-w-5xl items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 14 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full overflow-hidden rounded-3xl bg-white border border-zinc-200 shadow-2xl"
            >
              {/* Topo do Modal */}
              <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
                    <Film className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-zinc-500">
                      {project.badge}
                    </span>
                    <h2 className="truncate text-lg sm:text-xl font-semibold text-zinc-900">
                      {project.title}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar janela"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Player de Vídeo */}
              <div className="bg-paper-100 px-3 pt-3 sm:px-6 sm:pt-6">
                <CustomVideoPlayer
                  src={project.videoUrl}
                  fallbackSrc={project.fallbackVideoUrl}
                  poster={project.posterUrl}
                  fallbackPoster={project.fallbackPosterUrl}
                  title={project.title}
                  badge={project.badge}
                  scenes={project.scriptScenes}
                  autoPlay
                  globalShortcuts
                  seekRequest={seekRequest}
                />
              </div>

              {/* Detalhes do Projeto */}
              <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  {/* Sobre o Projeto */}
                  <div className="rounded-2xl bg-paper-100 border border-zinc-200/80 p-5">
                    <div className="flex items-center gap-2 text-zinc-800">
                      <BookOpen className="h-4 w-4" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider">
                        Sobre este projeto
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
                      {project.academicContext}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                      {project.synopsis}
                    </p>
                  </div>

                  {/* Roteiro / Cenas */}
                  <div className="rounded-2xl bg-paper-100 border border-zinc-200/80 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-zinc-800">
                        <FileText className="h-4 w-4" />
                        <h3 className="text-xs font-semibold uppercase tracking-wider">
                          Roteiro & Momentos
                        </h3>
                      </div>
                      <span className="text-[11px] text-zinc-500">
                        Clique para pular no vídeo
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2">
                      {project.scriptScenes.map((scene) => (
                        <button
                          key={scene.timeLabel}
                          type="button"
                          onClick={() => jumpToScene(scene.timestamp)}
                          className="group flex w-full items-start gap-3 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200/80 p-3 text-left transition-all"
                        >
                          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-100 px-2 py-1 font-mono text-xs font-medium text-zinc-800">
                            <Clock className="h-3 w-3" />
                            {scene.timeLabel}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold text-zinc-900">
                              {scene.title}
                            </h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                              {scene.description}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ferramentas e Ficha Técnica */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-2xl bg-paper-100 border border-zinc-200/80 p-5">
                    <div className="flex items-center gap-2 text-zinc-800">
                      <Wrench className="h-4 w-4" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider">
                        Ferramentas que usei
                      </h3>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.software.map((sw) => (
                        <span
                          key={sw}
                          className="rounded-xl bg-white border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-800"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-zinc-200/60 px-2.5 py-1 text-[11px] text-zinc-600"
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-paper-100 border border-zinc-200/80 p-5">
                    <div className="flex items-center gap-2 text-zinc-800">
                      <SlidersHorizontal className="h-4 w-4" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider">
                        Ficha Técnica
                      </h3>
                    </div>

                    <dl className="mt-3 divide-y divide-zinc-200/70 text-xs">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-zinc-500">Resolução</dt>
                        <dd className="font-mono text-right text-zinc-800">
                          {project.technicalSheet.resolution}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-zinc-500">Taxa de Quadros</dt>
                        <dd className="font-mono text-right text-zinc-800">
                          {project.technicalSheet.frameRate}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-zinc-500">Formato</dt>
                        <dd className="font-mono text-right text-zinc-800">
                          {project.technicalSheet.codec}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-zinc-500">Áudio</dt>
                        <dd className="font-mono text-right text-zinc-800">
                          {project.technicalSheet.audioFormat}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-zinc-500">Produção</dt>
                        <dd className="text-right font-medium text-zinc-900">
                          {project.technicalSheet.role}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
