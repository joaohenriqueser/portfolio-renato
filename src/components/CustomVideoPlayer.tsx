import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Keyboard,
  Loader2,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ScriptScene } from '../types/media';
import { formatTime } from '../utils/formatTime';

export interface CustomVideoPlayerProps {
  src: string;
  fallbackSrc?: string;
  poster?: string;
  fallbackPoster?: string;
  title?: string;
  badge?: string;
  scenes?: ScriptScene[];
  autoPlay?: boolean;
  globalShortcuts?: boolean;
  seekRequest?: { time: number; nonce: number } | null;
  className?: string;
}

type ActionFeedback = {
  id: number;
  icon: 'play' | 'pause' | 'forward' | 'rewind' | 'mute' | 'unmute';
  label?: string;
};

const AUTO_HIDE_DELAY_MS = 2500;

export const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({
  src,
  fallbackSrc,
  poster,
  fallbackPoster,
  title,
  badge,
  scenes = [],
  autoPlay = false,
  globalShortcuts = false,
  seekRequest = null,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const feedbackCounterRef = useRef(0);

  const [activeSrc, setActiveSrc] = useState(src);
  const [activePoster, setActivePoster] = useState(poster);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);

  const [volume, setVolume] = useState(0.85);
  const [previousVolume, setPreviousVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [controlsVisible, setControlsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [showShortcutsHint, setShowShortcutsHint] = useState(false);

  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState<number>(0);
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null);
  const [hasError, setHasError] = useState(false);

  const triggerFeedback = useCallback(
    (icon: ActionFeedback['icon'], label?: string) => {
      feedbackCounterRef.current += 1;
      const id = feedbackCounterRef.current;
      setFeedback({ id, icon, label });
      window.setTimeout(() => {
        setFeedback((prev) => (prev?.id === id ? null : prev));
      }, 550);
    },
    []
  );

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleAutoHide = useCallback(() => {
    clearHideTimer();
    setControlsVisible(true);
    hideTimerRef.current = window.setTimeout(() => {
      const video = videoRef.current;
      if (video && !video.paused && !video.ended && !isScrubbing && !showShortcutsHint) {
        setControlsVisible(false);
      }
    }, AUTO_HIDE_DELAY_MS);
  }, [clearHideTimer, isScrubbing, showShortcutsHint]);

  // Atualiza src e poster quando o projeto muda
  useEffect(() => {
    setActiveSrc(src);
    setActivePoster(poster);
    setHasError(false);
    setIsEnded(false);
    setCurrentTime(0);
    setDuration(0);
    setBufferedEnd(0);
    setControlsVisible(true);
  }, [src, poster]);

  // Verifica se o poster local existe, senão usa fallbackPoster
  useEffect(() => {
    if (!poster || !fallbackPoster) return;
    const img = new Image();
    img.src = poster;
    img.onerror = () => setActivePoster(fallbackPoster);
  }, [poster, fallbackPoster]);

  // Recarrega o elemento de vídeo quando activeSrc muda
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.load();
    if (autoPlay) {
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          scheduleAutoHide();
        })
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(false);
    }
  }, [activeSrc, autoPlay, scheduleAutoHide]);

  // Responde ao clique nos tempos do roteiro
  useEffect(() => {
    if (!seekRequest || !videoRef.current) return;
    const video = videoRef.current;
    const target = Math.max(0, Math.min(seekRequest.time, video.duration || seekRequest.time));
    video.currentTime = target;
    setCurrentTime(target);
    setIsEnded(false);
    video
      .play()
      .then(() => {
        setIsPlaying(true);
        scheduleAutoHide();
      })
      .catch(() => {});
  }, [seekRequest, scheduleAutoHide]);

  useEffect(() => {
    if (!isPlaying || isEnded || isScrubbing) {
      clearHideTimer();
      setControlsVisible(true);
    } else {
      scheduleAutoHide();
    }
  }, [isPlaying, isEnded, isScrubbing, clearHideTimer, scheduleAutoHide]);

  useEffect(() => {
    return () => clearHideTimer();
  }, [clearHideTimer]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const fsElement =
        document.fullscreenElement ||
        (document as unknown as { webkitFullscreenElement?: Element }).webkitFullscreenElement;
      setIsFullscreen(fsElement === containerRef.current);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      if (video.ended) video.currentTime = 0;
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsEnded(false);
          triggerFeedback('play');
          scheduleAutoHide();
        })
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
      triggerFeedback('pause');
      setControlsVisible(true);
    }
  }, [scheduleAutoHide, triggerFeedback]);

  const skipSeconds = useCallback(
    (delta: number) => {
      const video = videoRef.current;
      if (!video) return;
      const maxDuration = Number.isFinite(video.duration)
        ? video.duration
        : currentTime + Math.abs(delta);
      const nextTime = Math.max(0, Math.min(maxDuration, video.currentTime + delta));
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
      if (nextTime < maxDuration) setIsEnded(false);
      triggerFeedback(delta > 0 ? 'forward' : 'rewind', delta > 0 ? '+10s' : '-10s');
      scheduleAutoHide();
    },
    [currentTime, scheduleAutoHide, triggerFeedback]
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted || volume === 0) {
      const restored = previousVolume > 0.05 ? previousVolume : 0.75;
      video.muted = false;
      video.volume = restored;
      setIsMuted(false);
      setVolume(restored);
      triggerFeedback('unmute', `${Math.round(restored * 100)}%`);
    } else {
      setPreviousVolume(volume);
      video.muted = true;
      setIsMuted(true);
      triggerFeedback('mute', 'Mudo');
    }
    scheduleAutoHide();
  }, [isMuted, previousVolume, scheduleAutoHide, triggerFeedback, volume]);

  const handleVolumeChange = useCallback(
    (nextVol: number) => {
      const video = videoRef.current;
      const clamped = Math.max(0, Math.min(1, nextVol));
      setVolume(clamped);
      if (clamped > 0) {
        setPreviousVolume(clamped);
        setIsMuted(false);
        if (video) {
          video.muted = false;
          video.volume = clamped;
        }
      } else {
        setIsMuted(true);
        if (video) {
          video.muted = true;
          video.volume = 0;
        }
      }
      scheduleAutoHide();
    },
    [scheduleAutoHide]
  );

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      const fsElement =
        document.fullscreenElement ||
        (document as unknown as { webkitFullscreenElement?: Element }).webkitFullscreenElement;

      if (!fsElement) {
        if (container.requestFullscreen) {
          await container.requestFullscreen();
        } else if (
          (container as unknown as { webkitRequestFullscreen?: () => Promise<void> })
            .webkitRequestFullscreen
        ) {
          await (
            container as unknown as { webkitRequestFullscreen: () => Promise<void> }
          ).webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (
          (document as unknown as { webkitExitFullscreen?: () => Promise<void> })
            .webkitExitFullscreen
        ) {
          await (
            document as unknown as { webkitExitFullscreen: () => Promise<void> }
          ).webkitExitFullscreen();
        }
      }
    } catch {
      // Ignore fullscreen errors
    }
    scheduleAutoHide();
  }, [scheduleAutoHide]);

  // Atalhos de Teclado: Espaço, Setas, M, F
  useEffect(() => {
    const isActiveTarget = globalShortcuts || isHovered || isFocused || isFullscreen;
    if (!isActiveTarget) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        const isTextField =
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable ||
          (tag === 'INPUT' && (target as HTMLInputElement).type !== 'range');
        if (isTextField) return;
      }

      if (e.ctrlKey || e.altKey || e.metaKey) return;

      switch (e.key) {
        case ' ':
        case 'Spacebar':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          skipSeconds(10);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          skipSeconds(-10);
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          toggleMute();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    globalShortcuts,
    isHovered,
    isFocused,
    isFullscreen,
    togglePlay,
    skipSeconds,
    toggleMute,
    toggleFullscreen,
  ]);

  const getFractionFromClientX = (clientX: number): number => {
    const bar = progressBarRef.current;
    if (!bar) return 0;
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const seekToFraction = (fraction: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const nextTime = fraction * video.duration;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    if (nextTime < video.duration) setIsEnded(false);
  };

  const handleTimelinePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    const fraction = getFractionFromClientX(e.clientX);
    setHoverPercent(fraction * 100);
    if (duration > 0) setHoverTime(fraction * duration);
    seekToFraction(fraction);
  };

  const handleTimelinePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const fraction = getFractionFromClientX(e.clientX);
    setHoverPercent(fraction * 100);
    if (duration > 0) setHoverTime(fraction * duration);
    if (isScrubbing) seekToFraction(fraction);
  };

  const handleTimelinePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrubbing) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      setIsScrubbing(false);
      scheduleAutoHide();
    }
  };

  const getHoveredSceneTitle = (timeSec: number | null): string | null => {
    if (timeSec === null || scenes.length === 0) return null;
    let matched: ScriptScene | null = null;
    for (const scene of scenes) {
      if (timeSec >= scene.timestamp) matched = scene;
    }
    return matched ? matched.title : null;
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const bufferedPercent = duration > 0 ? Math.min(100, (bufferedEnd / duration) * 100) : 0;
  const effectiveVolume = isMuted ? 0 : volume;
  const hoveredSceneTitle = getHoveredSceneTitle(hoverTime);

  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label={title ? `Player de vídeo: ${title}` : 'Player de vídeo'}
      onMouseEnter={() => {
        setIsHovered(true);
        scheduleAutoHide();
      }}
      onMouseMove={scheduleAutoHide}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoverTime(null);
        if (isPlaying && !isScrubbing) {
          clearHideTimer();
          setControlsVisible(false);
        }
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onTouchStart={scheduleAutoHide}
      className={`group relative overflow-hidden rounded-2xl bg-zinc-950 select-none outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 border border-zinc-200/80 shadow-soft-lg ${
        !controlsVisible && isPlaying ? 'cursor-none' : 'cursor-default'
      } ${
        isFullscreen
          ? 'w-screen h-screen rounded-none border-none flex items-center justify-center'
          : ''
      } ${className}`}
    >
      {/* Elemento de Vídeo HTML5 Nativo */}
      <video
        ref={videoRef}
        src={activeSrc}
        poster={activePoster}
        playsInline
        preload="metadata"
        onClick={() => {
          containerRef.current?.focus({ preventScroll: true });
          togglePlay();
        }}
        onDoubleClick={toggleFullscreen}
        onLoadedMetadata={(e) => {
          const vid = e.currentTarget;
          setDuration(vid.duration || 0);
          vid.volume = volume;
          vid.muted = isMuted;
        }}
        onTimeUpdate={(e) => {
          const vid = e.currentTarget;
          if (!isScrubbing) setCurrentTime(vid.currentTime);
          if (vid.buffered.length > 0) {
            setBufferedEnd(vid.buffered.end(vid.buffered.length - 1));
          }
        }}
        onProgress={(e) => {
          const vid = e.currentTarget;
          if (vid.buffered.length > 0) {
            setBufferedEnd(vid.buffered.end(vid.buffered.length - 1));
          }
        }}
        onPlay={() => {
          setIsPlaying(true);
          setIsEnded(false);
        }}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        onEnded={() => {
          setIsPlaying(false);
          setIsEnded(true);
          setControlsVisible(true);
        }}
        onError={() => {
          // Se o arquivo local /videos/video-X.mp4 ainda não foi colocado, usa o fallback automaticamente
          if (fallbackSrc && activeSrc !== fallbackSrc) {
            setActiveSrc(fallbackSrc);
          } else {
            setHasError(true);
            setIsBuffering(false);
          }
        }}
        className={`w-full h-full object-contain bg-zinc-950 ${
          isFullscreen ? 'max-h-screen' : 'aspect-video'
        }`}
      />

      {/* Topo do Player */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 bg-gradient-to-b from-black/70 via-black/25 to-transparent p-4 transition-all duration-300 ${
          controlsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
      >
        <div className="flex flex-col gap-0.5">
          {badge && (
            <span className="w-fit rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
              {badge}
            </span>
          )}
          {title && (
            <h3 className="text-sm sm:text-base font-medium text-white drop-shadow">
              {title}
            </h3>
          )}
        </div>

        {/* Botão de Atalhos */}
        <div className="pointer-events-auto relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowShortcutsHint((prev) => !prev);
            }}
            aria-label="Ver atalhos de teclado"
            aria-expanded={showShortcutsHint}
            className="flex items-center gap-1.5 rounded-lg bg-black/50 hover:bg-black/75 border border-white/15 px-2.5 py-1.5 text-xs text-white backdrop-blur-md transition-colors"
          >
            <Keyboard className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Atalhos</span>
          </button>

          <AnimatePresence>
            {showShortcutsHint && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-zinc-200 p-3.5 text-xs text-zinc-800 shadow-xl z-40"
              >
                <p className="mb-2 font-semibold text-zinc-900">Atalhos do Player</p>
                <ul className="space-y-1.5">
                  <li className="flex items-center justify-between">
                    <span className="text-zinc-500">Play / Pause</span>
                    <kbd className="rounded bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px]">
                      Espaço
                    </kbd>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-zinc-500">Voltar 10s</span>
                    <kbd className="rounded bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px]">
                      ←
                    </kbd>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-zinc-500">Avançar 10s</span>
                    <kbd className="rounded bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px]">
                      →
                    </kbd>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-zinc-500">Mudo / Som</span>
                    <kbd className="rounded bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px]">
                      M
                    </kbd>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-zinc-500">Tela Cheia</span>
                    <kbd className="rounded bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px]">
                      F
                    </kbd>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Botão Central de Play & Feedback Visual */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        {isBuffering && !hasError && (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 backdrop-blur-md">
            <Loader2 className="h-6 w-6 animate-spin text-white" />
          </div>
        )}

        {!isPlaying && !isBuffering && !feedback && !hasError && (
          <motion.button
            type="button"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              containerRef.current?.focus({ preventScroll: true });
              togglePlay();
            }}
            aria-label={isEnded ? 'Assistir novamente' : 'Reproduzir vídeo'}
            className="pointer-events-auto flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-full bg-white/95 hover:bg-white text-zinc-900 shadow-xl transition-all"
          >
            {isEnded ? (
              <RotateCcw className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6 translate-x-0.5 fill-current" />
            )}
          </motion.button>
        )}

        <AnimatePresence>
          {feedback && (
            <motion.div
              key={feedback.id}
              initial={{ opacity: 0.95, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.05 }}
              exit={{ opacity: 0, scale: 1.25 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-black/75 px-5 py-3.5 text-white backdrop-blur-md"
            >
              {feedback.icon === 'play' && <Play className="h-6 w-6 fill-current" />}
              {feedback.icon === 'pause' && <Pause className="h-6 w-6 fill-current" />}
              {feedback.icon === 'forward' && <RotateCw className="h-6 w-6" />}
              {feedback.icon === 'rewind' && <RotateCcw className="h-6 w-6" />}
              {feedback.icon === 'mute' && <VolumeX className="h-6 w-6" />}
              {feedback.icon === 'unmute' && <Volume2 className="h-6 w-6" />}
              {feedback.label && (
                <span className="font-mono text-xs font-medium">{feedback.label}</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {hasError && (
          <div className="pointer-events-auto mx-4 max-w-md rounded-2xl bg-white p-5 text-center text-zinc-900 shadow-xl">
            <p className="text-sm font-semibold">Vídeo não encontrado</p>
            <p className="mt-1 text-xs text-zinc-600">
              Coloque seu arquivo de vídeo em{' '}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono">
                public/videos/
              </code>
              .
            </p>
          </div>
        )}
      </div>

      {/* Barra Inferior de Controles Customizados (Auto-oculta após 2.5s) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3.5 pb-3.5 pt-10 sm:px-5 sm:pb-4 transition-all duration-300 ${
          controlsVisible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        {/* Barra de Progresso Interativa */}
        <div
          ref={progressBarRef}
          role="slider"
          tabIndex={0}
          aria-label="Barra de progresso do vídeo"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration || 0)}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
          onPointerDown={handleTimelinePointerDown}
          onPointerMove={handleTimelinePointerMove}
          onPointerUp={handleTimelinePointerUp}
          onPointerCancel={handleTimelinePointerUp}
          onMouseLeave={() => {
            if (!isScrubbing) setHoverTime(null);
          }}
          className="group/bar relative mb-3 flex h-5 cursor-pointer items-center touch-none"
        >
          {/* Prévia de Tempo no Hover */}
          <AnimatePresence>
            {hoverTime !== null && duration > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.12 }}
                style={{
                  left: `${Math.min(92, Math.max(8, hoverPercent))}%`,
                }}
                className="pointer-events-none absolute -top-9 -translate-x-1/2 flex flex-col items-center"
              >
                <div className="whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-zinc-900 shadow-md">
                  <span className="font-mono text-[11px] font-semibold">
                    {formatTime(hoverTime)}
                  </span>
                  {hoveredSceneTitle && (
                    <span className="ml-1.5 hidden sm:inline border-l border-zinc-200 pl-1.5 text-[11px] text-zinc-600">
                      {hoveredSceneTitle}
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trilho da Barra */}
          <div className="relative h-1.5 group-hover/bar:h-2 w-full overflow-hidden rounded-full bg-white/25 transition-all duration-150">
            <div
              style={{ width: `${bufferedPercent}%` }}
              className="absolute inset-y-0 left-0 rounded-full bg-white/35"
            />
            {hoverTime !== null && (
              <div
                style={{ width: `${hoverPercent}%` }}
                className="absolute inset-y-0 left-0 bg-white/25"
              />
            )}
            <div
              style={{ width: `${progressPercent}%` }}
              className="absolute inset-y-0 left-0 rounded-full bg-white"
            />

            {duration > 0 &&
              scenes.map((scene) => {
                if (scene.timestamp <= 0 || scene.timestamp >= duration) return null;
                const pos = (scene.timestamp / duration) * 100;
                return (
                  <span
                    key={scene.timeLabel}
                    style={{ left: `${pos}%` }}
                    title={scene.title}
                    className="absolute top-0 bottom-0 w-0.5 bg-black/60 z-10"
                  />
                );
              })}
          </div>

          <div
            style={{ left: `${progressPercent}%` }}
            className={`pointer-events-none absolute -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-white shadow transition-transform duration-150 ${
              isScrubbing
                ? 'scale-125 opacity-100'
                : 'scale-90 opacity-0 group-hover/bar:scale-100 group-hover/bar:opacity-100'
            }`}
          />
        </div>

        {/* Linha de Botões */}
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Play / Pause */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pausar (Espaço)' : 'Reproduzir (Espaço)'}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white hover:bg-zinc-100 text-zinc-900 transition-all active:scale-95"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5 fill-current" />
              )}
            </button>

            {/* Voltar 10s (-10s) */}
            <button
              type="button"
              onClick={() => skipSeconds(-10)}
              aria-label="Voltar 10 segundos (Seta Esquerda)"
              title="Voltar 10s (←)"
              className="flex h-9 items-center gap-1 rounded-xl bg-white/15 hover:bg-white/25 px-2.5 text-xs font-mono font-medium text-white transition-all active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>-10s</span>
            </button>

            {/* Avançar 10s (+10s) */}
            <button
              type="button"
              onClick={() => skipSeconds(10)}
              aria-label="Avançar 10 segundos (Seta Direita)"
              title="Avançar 10s (→)"
              className="flex h-9 items-center gap-1 rounded-xl bg-white/15 hover:bg-white/25 px-2.5 text-xs font-mono font-medium text-white transition-all active:scale-95"
            >
              <span>+10s</span>
              <RotateCw className="h-3.5 w-3.5" />
            </button>

            {/* Volume + Mute */}
            <div className="flex items-center gap-2 rounded-xl bg-white/15 px-2.5 py-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={effectiveVolume === 0 ? 'Ativar som (M)' : 'Silenciar (M)'}
                title="Mudo / Som (M)"
                className="text-white hover:text-zinc-200 transition-colors"
              >
                <VolumeIcon className="h-4 w-4" />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={effectiveVolume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                aria-label="Volume do áudio"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(effectiveVolume * 100)}
                style={{
                  background: `linear-gradient(to right, #ffffff ${
                    effectiveVolume * 100
                  }%, rgba(255,255,255,0.28) ${effectiveVolume * 100}%)`,
                }}
                className="studio-slider w-16 sm:w-20 h-1 rounded-full"
              />
            </div>

            {/* Timer 00:00 / 00:00 */}
            <div className="ml-1 font-mono text-xs sm:text-[13px] tabular-nums text-white/90">
              <span className="font-medium text-white">{formatTime(currentTime)}</span>
              <span className="mx-1 text-white/50">/</span>
              <span className="text-white/75">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Tela Cheia */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Sair da tela cheia (F)' : 'Tela cheia (F)'}
              title={isFullscreen ? 'Sair da tela cheia (F)' : 'Tela cheia (F)'}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white transition-all active:scale-95"
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
