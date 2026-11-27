import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Film, Keyboard, Maximize2 } from 'lucide-react';
import { VideoProject } from '../types/media';
import { CustomVideoPlayer } from './CustomVideoPlayer';

interface ShowcaseSectionProps {
  videos: VideoProject[];
  onExpandModal: (project: VideoProject) => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  videos,
  onExpandModal,
}) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoProject>(videos[0]);
  const [seekRequest, setSeekRequest] = useState<{
    time: number;
    nonce: number;
  } | null>(null);

  const handleSceneJump = (timestamp: number) => {
    setSeekRequest((prev) => ({
      time: timestamp,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  };

  return (
    <section id="showcase" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Player de Vídeo
            </span>
            <h2 className="mt-1.5 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Assista aos Vídeos Direto na Página
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-zinc-600">
              Desenvolvi este player do zero em HTML5 com controles próprios: avanço de
              10 segundos, prévia de tempo na barra, tela cheia e atalhos de teclado.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onExpandModal(selectedVideo)}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-200 px-4 py-2.5 text-xs font-medium text-zinc-800 shadow-sm transition-colors"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Ver detalhes e ficha técnica
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-8 flex flex-col gap-4"
          >
            <CustomVideoPlayer
              src={selectedVideo.videoUrl}
              fallbackSrc={selectedVideo.fallbackVideoUrl}
              poster={selectedVideo.posterUrl}
              fallbackPoster={selectedVideo.fallbackPosterUrl}
              title={selectedVideo.title}
              badge={selectedVideo.badge}
              scenes={selectedVideo.scriptScenes}
              seekRequest={seekRequest}
            />

            {/* Dica de Atalhos */}
            <div className="clean-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-zinc-600">
                <Keyboard className="h-4 w-4 text-zinc-500 shrink-0" />
                <span>Atalhos do teclado quando o player está ativo:</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                <span className="rounded-lg bg-zinc-100 border border-zinc-200/80 px-2 py-1 text-zinc-700">
                  <strong>Espaço</strong> Play/Pause
                </span>
                <span className="rounded-lg bg-zinc-100 border border-zinc-200/80 px-2 py-1 text-zinc-700">
                  <strong>← / →</strong> ±10s
                </span>
                <span className="rounded-lg bg-zinc-100 border border-zinc-200/80 px-2 py-1 text-zinc-700">
                  <strong>M</strong> Mudo
                </span>
                <span className="rounded-lg bg-zinc-100 border border-zinc-200/80 px-2 py-1 text-zinc-700">
                  <strong>F</strong> Tela cheia
                </span>
              </div>
            </div>
          </motion.div>

          {/* Seletor de Vídeos e Momentos */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-4 flex flex-col gap-5"
          >
            <div className="clean-card rounded-3xl p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Escolher Vídeo
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {videos.length} vídeos
                </span>
              </div>

              <div className="space-y-2">
                {videos.map((vid) => {
                  const active = vid.id === selectedVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        setSelectedVideo(vid);
                        setSeekRequest(null);
                      }}
                      className={`w-full flex items-center gap-3 rounded-2xl p-2.5 text-left transition-all border ${
                        active
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-paper-100/70 hover:bg-zinc-100 text-zinc-800 border-zinc-200/70'
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black/10">
                        <Film className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs sm:text-sm font-medium">
                          {vid.title}
                        </p>
                        <span
                          className={`font-mono text-[11px] ${
                            active ? 'text-zinc-300' : 'text-zinc-500'
                          }`}
                        >
                          {vid.durationLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Momentos / Roteiro Clicável */}
            <div className="clean-card flex-1 rounded-3xl p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Momentos do Vídeo
                </span>
                <Clock className="h-3.5 w-3.5 text-zinc-400" />
              </div>

              <div className="space-y-2">
                {selectedVideo.scriptScenes.map((scene) => (
                  <button
                    key={scene.timeLabel}
                    type="button"
                    onClick={() => handleSceneJump(scene.timestamp)}
                    className="group w-full rounded-xl bg-paper-100/80 hover:bg-zinc-100 border border-zinc-200/70 p-2.5 text-left transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-800">
                        {scene.title}
                      </span>
                      <span className="shrink-0 rounded bg-white border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-700">
                        {scene.timeLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 line-clamp-2">
                      {scene.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
