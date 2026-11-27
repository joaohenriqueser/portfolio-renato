import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Expand,
  Film,
  Gamepad2,
  Headphones,
  Layers,
  Play,
} from 'lucide-react';
import {
  AudioProject,
  InteractiveProject,
  MediaCategory,
  VideoProject,
} from '../types/media';
import { formatTime } from '../utils/formatTime';
import { AudioCard } from './AudioCard';
import { InteractiveCard } from './InteractiveCard';

interface ProjectGridProps {
  videos: VideoProject[];
  audios: AudioProject[];
  interactives: InteractiveProject[];
  onSelectVideo: (project: VideoProject) => void;
  onSelectInteractive: (project: InteractiveProject) => void;
}

const filterTabs: { id: MediaCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'Todos', icon: <Layers className="h-3.5 w-3.5" /> },
  { id: 'video', label: 'Vídeos', icon: <Film className="h-3.5 w-3.5" /> },
  { id: 'audio', label: 'Comercial', icon: <Headphones className="h-3.5 w-3.5" /> },
  { id: 'interactive', label: 'Jogo', icon: <Gamepad2 className="h-3.5 w-3.5" /> },
];

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  videos,
  audios,
  interactives,
  onSelectVideo,
  onSelectInteractive,
}) => {
  const [activeFilter, setActiveFilter] = useState<MediaCategory>('all');

  const showVideos = activeFilter === 'all' || activeFilter === 'video';
  const showAudios = activeFilter === 'all' || activeFilter === 'audio';
  const showInteractives = activeFilter === 'all' || activeFilter === 'interactive';

  return (
    <section id="projetos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabeçalho + Filtros */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Multimídia & Hipermídia
            </span>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Produções em Vídeo, Áudio & Interatividade
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-zinc-600">
              Clique em qualquer vídeo para abrir o player completo com os detalhes da
              produção.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos"
            className="inline-flex w-fit max-w-full flex-wrap sm:flex-nowrap shrink-0 items-center gap-1 rounded-2xl bg-white border border-zinc-200/90 p-1.5 shadow-sm"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative isolate inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl bg-zinc-900"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de Projetos */}
        <motion.div layout className="mt-10 space-y-6">
          <AnimatePresence mode="popLayout">
            {showVideos && (
              <motion.div
                key="videos-bento"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-2"
              >
                {videos.map((video) => (
                  <VideoCardItem
                    key={video.id}
                    video={video}
                    onSelectVideo={onSelectVideo}
                  />
                ))}
              </motion.div>
            )}

            {showAudios && (
              <motion.div
                key="audios-bento"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className={`grid grid-cols-1 gap-6 ${
                  audios.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
                }`}
              >
                {audios.map((audio) => (
                  <AudioCard key={audio.id} project={audio} />
                ))}
              </motion.div>
            )}

            {showInteractives && (
              <motion.div
                key="interactives-bento"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className={`grid grid-cols-1 gap-6 ${
                  interactives.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
                }`}
              >
                {interactives.map((item) => (
                  <InteractiveCard
                    key={item.id}
                    project={item}
                    onLaunchEmbed={onSelectInteractive}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

interface VideoCardItemProps {
  video: VideoProject;
  onSelectVideo: (project: VideoProject) => void;
}

const VideoCardItem: React.FC<VideoCardItemProps> = ({
  video,
  onSelectVideo,
}) => {
  const [durationLabel, setDurationLabel] = useState(video.durationLabel);

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onClick={() => onSelectVideo(video)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectVideo(video);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Assistir ${video.title}`}
      className="group clean-card clean-card-hover relative cursor-pointer overflow-hidden rounded-3xl flex flex-col justify-between"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
        {/* Renderiza o próprio frame do vídeo local em public/videos/ */}
        <video
          src={`${video.videoUrl}#t=0.5`}
          preload="metadata"
          muted
          playsInline
          onLoadedMetadata={(e) => {
            if (
              Number.isFinite(e.currentTarget.duration) &&
              e.currentTarget.duration > 0
            ) {
              setDurationLabel(formatTime(e.currentTarget.duration));
            }
          }}
          className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-zinc-900 shadow-sm">
            <Film className="h-3 w-3" />
            {video.badge}
          </span>
          <span className="rounded-lg bg-black/70 px-2.5 py-1 font-mono text-xs text-white">
            {durationLabel}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center justify-center rounded-full bg-white/95 group-hover:bg-white p-3.5 text-zinc-900 shadow-lg transition-transform duration-200 group-hover:scale-110">
            <Play className="h-5 w-5 translate-x-0.5 fill-current" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-zinc-900">
                {video.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-zinc-500">
                {video.subtitle}
              </p>
            </div>
            <span className="shrink-0 rounded-xl bg-zinc-100 group-hover:bg-zinc-900 p-2 text-zinc-600 group-hover:text-white transition-colors">
              <Expand className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-600 line-clamp-2">
            {video.synopsis}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3.5">
          <div className="flex flex-wrap gap-1.5">
            {video.software.map((sw) => (
              <span
                key={sw}
                className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600"
              >
                {sw}
              </span>
            ))}
          </div>
          <span className="text-xs font-medium text-zinc-900">
            Abrir vídeo →
          </span>
        </div>
      </div>
    </motion.article>
  );
};
