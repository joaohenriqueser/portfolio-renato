import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Gamepad2, Maximize, X } from 'lucide-react';
import { InteractiveProject } from '../types/media';

interface InteractiveModalProps {
  project: InteractiveProject | null;
  onClose: () => void;
}

export const InteractiveModal: React.FC<InteractiveModalProps> = ({
  project,
  onClose,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      iframeRef.current?.focus();
    }, 150);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [project]);

  const handleFullscreen = () => {
    const el = iframeRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Jogo: ${project.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white border border-zinc-200 shadow-2xl"
          >
            {/* Topo do Modal do Jogo */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
                  <Gamepad2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {project.controlsHint}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFullscreen}
                  title="Tela cheia"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors"
                >
                  <Maximize className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Tela cheia</span>
                </button>

                {project.iframeUrl && (
                  <a
                    href={project.iframeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors"
                  >
                    <span className="hidden sm:inline">Nova guia</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar jogo"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Jogo Real Incorporado (Neon Survivor) */}
            <div className="bg-[#060812]">
              <iframe
                ref={iframeRef}
                src={project.iframeUrl || './jogo/index.html'}
                title={project.title}
                allow="fullscreen; autoplay"
                className="h-[76vh] w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
