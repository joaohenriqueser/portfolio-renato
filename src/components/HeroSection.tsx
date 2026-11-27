import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Play } from 'lucide-react';
import { authorProfile } from '../data/projectsData';
import { VideoProject } from '../types/media';
import { formatTime } from '../utils/formatTime';

interface HeroSectionProps {
  featuredVideo: VideoProject;
  onOpenFeaturedVideo: (project: VideoProject) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredVideo,
  onOpenFeaturedVideo,
}) => {
  const [photoLoaded, setPhotoLoaded] = useState(true);
  const [realDuration, setRealDuration] = useState<string>(
    featuredVideo.durationLabel
  );

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Coluna Esquerda: Apresentação Pessoal */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full bg-white border border-zinc-200 px-3.5 py-1.5 shadow-sm"
            >
              <span className="text-xs font-medium text-zinc-800">
                {authorProfile.name}
              </span>
              <span className="h-1 w-1 rounded-full bg-zinc-300" />
              <span className="text-xs text-zinc-500">
                {authorProfile.role}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-4xl font-semibold leading-[1.12] tracking-tight text-zinc-900 sm:text-5xl lg:text-[50px]"
            >
              Lógica para resolver problemas.{' '}
              <span className="font-serif italic font-normal text-zinc-700">
                Organização
              </span>{' '}
              para entregar resultados.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-600"
            >
              {authorProfile.shortBio} Aqui você encontra minha trajetória, meu
              portfólio e as produções práticas de vídeo, comercial em áudio e
              projetos interativos.
            </motion.p>

            {/* Botões de Ação */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 px-5 py-3 text-sm font-medium text-white transition-all"
              >
                <span>Ver produções & mídias</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#sobre"
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-200/90 px-5 py-3 text-sm font-medium text-zinc-800 transition-all"
              >
                <FileText className="h-4 w-4 text-zinc-600" />
                <span>Sobre mim & Portfólio</span>
              </a>
            </motion.div>

            {/* Resumo Rápido */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-200/80 pt-6 max-w-lg"
            >
              {authorProfile.highlights.map((item) => (
                <div key={item.label}>
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-xs sm:text-sm font-medium text-zinc-800">
                    {item.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Coluna Direita: Card Pessoal + Destaque de Vídeo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="clean-card rounded-3xl p-4 sm:p-5">
              {/* Cabeçalho com Foto do João Henrique */}
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {photoLoaded ? (
                    <img
                      src={authorProfile.photoUrl}
                      alt={authorProfile.fullName}
                      onError={() => setPhotoLoaded(false)}
                      className="h-12 w-12 shrink-0 rounded-full object-cover border border-zinc-200"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                      {authorProfile.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-semibold text-zinc-900">
                      {authorProfile.fullName}
                    </h2>
                    <p className="truncate text-xs text-zinc-500">
                      {authorProfile.institution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Preview Real do Vídeo 1 */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenFeaturedVideo(featuredVideo)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenFeaturedVideo(featuredVideo);
                  }
                }}
                aria-label={`Assistir ${featuredVideo.title}`}
                className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-200/80"
              >
                <video
                  src={`${featuredVideo.videoUrl}#t=0.5`}
                  preload="metadata"
                  muted
                  playsInline
                  onLoadedMetadata={(e) => {
                    if (
                      Number.isFinite(e.currentTarget.duration) &&
                      e.currentTarget.duration > 0
                    ) {
                      setRealDuration(formatTime(e.currentTarget.duration));
                    }
                  }}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 rounded-full bg-white/95 group-hover:bg-white px-4 py-2 text-zinc-900 shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span className="text-xs font-semibold">Assistir vídeo</span>
                  </div>
                </div>

                <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2 text-white">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-300">
                      {featuredVideo.badge}
                    </span>
                    <p className="text-sm font-medium leading-snug">
                      {featuredVideo.title}
                    </p>
                  </div>
                  <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-[11px] text-zinc-100">
                    {realDuration}
                  </span>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between px-1 text-xs text-zinc-500">
                <span>Player próprio em HTML5</span>
                <button
                  type="button"
                  onClick={() => onOpenFeaturedVideo(featuredVideo)}
                  className="font-medium text-zinc-900 hover:underline"
                >
                  Abrir vídeo →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
