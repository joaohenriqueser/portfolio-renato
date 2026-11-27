import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Headphones, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AudioProject } from '../types/media';
import { formatTime } from '../utils/formatTime';
import { StudioSynthEngine } from '../utils/synthAudio';

interface AudioCardProps {
  project: AudioProject;
}

export const AudioCard: React.FC<AudioCardProps> = ({ project }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const waveformRef = useRef<HTMLDivElement | null>(null);
  const synthRef = useRef<StudioSynthEngine | null>(null);
  const synthTimerRef = useRef<number | null>(null);

  const [activeAudioSrc, setActiveAudioSrc] = useState(project.audioUrl);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useSynthFallback, setUseSynthFallback] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(project.durationSeconds);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  // Estados para arrastar (scrubbing) no áudio
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState(0);

  useEffect(() => {
    setActiveAudioSrc(project.audioUrl);
    return () => {
      if (synthTimerRef.current) window.clearInterval(synthTimerRef.current);
      synthRef.current?.dispose();
    };
  }, [project.audioUrl]);

  const stopPlayback = () => {
    if (audioRef.current) audioRef.current.pause();
    synthRef.current?.stop();
    if (synthTimerRef.current) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    setIsPlaying(false);
  };

  const startSynthMode = () => {
    setUseSynthFallback(true);
    if (!synthRef.current) synthRef.current = new StudioSynthEngine();
    setDuration(project.durationSeconds);
    synthRef.current.start(project.synthPreset, volume, isMuted);
    setIsPlaying(true);

    if (synthTimerRef.current) window.clearInterval(synthTimerRef.current);
    synthTimerRef.current = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= project.durationSeconds) {
          stopPlayback();
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    if (useSynthFallback) {
      startSynthMode();
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      startSynthMode();
      return;
    }

    audio.volume = volume;
    audio.muted = isMuted;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        if (project.fallbackAudioUrl && activeAudioSrc !== project.fallbackAudioUrl) {
          setActiveAudioSrc(project.fallbackAudioUrl);
          setTimeout(() => {
            audioRef.current
              ?.play()
              .then(() => setIsPlaying(true))
              .catch(() => startSynthMode());
          }, 50);
        } else {
          startSynthMode();
        }
      });
  };

  const applySeekTime = (targetTime: number) => {
    const clamped = Math.max(0, Math.min(duration, targetTime));
    setCurrentTime(clamped);
    if (!useSynthFallback && audioRef.current && Number.isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = clamped;
    }
  };

  const getFractionFromPointer = (clientX: number): number => {
    const el = waveformRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const handleWaveformPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    const fraction = getFractionFromPointer(e.clientX);
    setHoverPercent(fraction * 100);
    setHoverTime(fraction * duration);
    applySeekTime(fraction * duration);
  };

  const handleWaveformPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const fraction = getFractionFromPointer(e.clientX);
    setHoverPercent(fraction * 100);
    setHoverTime(fraction * duration);
    if (isScrubbing) {
      applySeekTime(fraction * duration);
    }
  };

  const handleWaveformPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrubbing) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      setIsScrubbing(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) audioRef.current.muted = nextMuted;
    synthRef.current?.setVolume(volume, nextMuted);
  };

  const handleVolumeSlider = (val: number) => {
    setVolume(val);
    const muted = val === 0;
    setIsMuted(muted);
    if (audioRef.current) {
      audioRef.current.volume = val;
      audioRef.current.muted = muted;
    }
    synthRef.current?.setVolume(val, muted);
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const progressPercent = progressRatio * 100;
  const activeBarsCount = Math.floor(progressRatio * project.waveformPeaks.length);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="clean-card clean-card-hover flex flex-col justify-between rounded-3xl p-5 sm:p-6 select-none"
    >
      <audio
        ref={audioRef}
        src={activeAudioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onTimeUpdate={(e) => {
          if (!useSynthFallback && !isScrubbing) {
            setCurrentTime(e.currentTarget.currentTime);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          if (project.fallbackAudioUrl && activeAudioSrc !== project.fallbackAudioUrl) {
            setActiveAudioSrc(project.fallbackAudioUrl);
          } else {
            setUseSynthFallback(true);
          }
        }}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-200/80 px-3 py-1 text-xs font-medium text-zinc-700">
            <Headphones className="h-3.5 w-3.5 text-zinc-500" />
            Comercial & Spot de Áudio
          </span>

          <span className="font-mono text-xs text-zinc-400">
            {project.sampleRate} • {project.bitDepth}
          </span>
        </div>

        <h3 className="mt-3.5 text-lg sm:text-xl font-semibold text-zinc-900">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-zinc-500">{project.subtitle}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
          {project.description}
        </p>
      </div>

      {/* Player de Áudio com Ondas e Barra Arrastável */}
      <div className="mt-5 rounded-2xl bg-paper-100 border border-zinc-200/80 p-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pausar ${project.title}` : `Ouvir ${project.title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-900 hover:bg-zinc-800 text-white shadow-sm transition-transform active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5 fill-current" />
            )}
          </button>

          {/* Área de Ondas + Barra de Progresso Arrastável */}
          <div className="flex-1 flex flex-col gap-2">
            <div
              ref={waveformRef}
              role="slider"
              tabIndex={0}
              aria-label={`Arrastar tempo do áudio ${project.title}`}
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
              onPointerDown={handleWaveformPointerDown}
              onPointerMove={handleWaveformPointerMove}
              onPointerUp={handleWaveformPointerUp}
              onPointerCancel={handleWaveformPointerUp}
              onMouseLeave={() => {
                if (!isScrubbing) setHoverTime(null);
              }}
              className="group/wave relative flex items-center justify-between gap-[3px] h-11 px-1 cursor-grab active:cursor-grabbing touch-none"
            >
              {/* Tooltip de tempo ao passar o mouse ou arrastar */}
              <AnimatePresence>
                {hoverTime !== null && duration > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 3 }}
                    transition={{ duration: 0.1 }}
                    style={{
                      left: `${Math.min(92, Math.max(8, hoverPercent))}%`,
                    }}
                    className="pointer-events-none absolute -top-7 -translate-x-1/2 rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-medium text-white shadow"
                  >
                    {formatTime(hoverTime)}
                  </motion.div>
                )}
              </AnimatePresence>

              {project.waveformPeaks.map((peak, idx) => {
                const isPassed = idx <= activeBarsCount && (isPlaying || currentTime > 0);
                return (
                  <div
                    key={idx}
                    className="flex h-full flex-1 items-center justify-center pointer-events-none"
                  >
                    <motion.span
                      animate={
                        isPlaying && !isScrubbing
                          ? { scaleY: [1, idx % 2 === 0 ? 1.2 : 0.8, 1] }
                          : { scaleY: 1 }
                      }
                      transition={{
                        duration: 0.55 + (idx % 4) * 0.1,
                        repeat: isPlaying && !isScrubbing ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      style={{ height: `${Math.max(18, peak)}%` }}
                      className={`w-full max-w-[4px] rounded-full transition-colors ${
                        isPassed
                          ? 'bg-zinc-900'
                          : 'bg-zinc-300 group-hover/wave:bg-zinc-400/80'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Slider Deslizante de Progresso (arraste direto na bolinha) */}
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={currentTime}
              onChange={(e) => applySeekTime(parseFloat(e.target.value))}
              aria-label={`Linha do tempo de ${project.title}`}
              style={{
                background: `linear-gradient(to right, #18181b ${progressPercent}%, #d4d4d8 ${progressPercent}%)`,
              }}
              className="studio-slider w-full h-1 rounded-full"
            />
          </div>
        </div>

        {/* Tempo e Volume */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-200/70 pt-2.5">
          <div className="font-mono text-xs tabular-nums text-zinc-600">
            <span className="font-semibold text-zinc-900">{formatTime(currentTime)}</span>
            <span className="mx-1 text-zinc-400">/</span>
            <span>{formatTime(duration)}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => handleVolumeSlider(parseFloat(e.target.value))}
              aria-label={`Volume de ${project.title}`}
              style={{
                background: `linear-gradient(to right, #18181b ${
                  (isMuted ? 0 : volume) * 100
                }%, #d4d4d8 ${(isMuted ? 0 : volume) * 100}%)`,
              }}
              className="studio-slider w-16 h-1 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Ferramentas */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {project.software.map((sw) => (
          <span
            key={sw}
            className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600"
          >
            {sw}
          </span>
        ))}
      </div>
    </motion.article>
  );
};
