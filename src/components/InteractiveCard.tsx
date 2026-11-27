import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Gamepad2, Play } from 'lucide-react';
import { InteractiveProject } from '../types/media';

interface InteractiveCardProps {
  project: InteractiveProject;
  onLaunchEmbed: (project: InteractiveProject) => void;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  project,
  onLaunchEmbed,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="clean-card clean-card-hover flex flex-col justify-between rounded-3xl p-5 sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-200/80 px-3 py-1 text-xs font-medium text-zinc-700">
            <Gamepad2 className="h-3.5 w-3.5 text-zinc-500" />
            {project.badge}
          </span>

          <span className="font-mono text-xs text-zinc-400">
            {project.engine} • {project.fpsTarget}
          </span>
        </div>

        {/* Banner de Preview do Jogo */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => onLaunchEmbed(project)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onLaunchEmbed(project);
            }
          }}
          aria-label={`Jogar ${project.title}`}
          className="group relative mt-4 h-44 cursor-pointer overflow-hidden rounded-2xl bg-[#060812] border border-zinc-200/80 flex flex-col items-center justify-center text-center px-4"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.16)_0%,transparent_70%)]" />
          <span className="relative z-10 font-mono text-[11px] font-bold tracking-widest uppercase text-cyan-400">
            Top-Down Roguelite • 3 Fases + Chefes
          </span>
          <h4 className="relative z-10 mt-1 text-2xl sm:text-3xl font-black tracking-wider uppercase bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            NEON SURVIVOR
          </h4>
          <span className="relative z-10 mt-4 inline-flex items-center gap-2 rounded-full bg-white group-hover:bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-900 shadow-lg transition-transform group-hover:scale-105">
            <Play className="h-3.5 w-3.5 fill-current" />
            Jogar agora no navegador
          </span>
        </div>

        <h3 className="mt-4 text-lg sm:text-xl font-semibold text-zinc-900">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-zinc-500">
          {project.subtitle}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-4">
        <button
          type="button"
          onClick={() => onLaunchEmbed(project)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 py-2.5 px-4 text-xs font-medium text-white transition-colors"
        >
          <Gamepad2 className="h-4 w-4" />
          Jogar aqui na página
        </button>

        {project.iframeUrl && (
          <a
            href={project.iframeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 py-2.5 px-4 text-xs font-medium text-zinc-800 transition-colors"
          >
            <span>Abrir em nova guia</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
};
