export type MediaCategory = 'all' | 'video' | 'audio' | 'interactive';

export interface ScriptScene {
  timestamp: number;
  timeLabel: string;
  title: string;
  description: string;
}

export interface TechnicalSpec {
  resolution: string;
  frameRate: string;
  codec: string;
  audioFormat: string;
  aspectRatio: string;
  semester: string;
  role: string;
}

export interface VideoProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'video';
  featured?: boolean;
  /** Caminho local dentro da pasta public/videos/ (ex: '/videos/video-1.mp4') */
  videoUrl: string;
  /** Vídeo de demonstração usado automaticamente enquanto o arquivo local não for colocado */
  fallbackVideoUrl?: string;
  /** Capa local dentro de public/imagens/ (ex: '/imagens/capa-1.jpg') */
  posterUrl: string;
  fallbackPosterUrl?: string;
  durationLabel: string;
  badge: string;
  tags: string[];
  software: string[];
  synopsis: string;
  academicContext: string;
  scriptScenes: ScriptScene[];
  technicalSheet: TechnicalSpec;
}

export interface AudioProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'audio';
  /** Caminho local dentro da pasta public/audios/ (ex: '/audios/audio-1.mp3') */
  audioUrl: string;
  fallbackAudioUrl?: string;
  durationSeconds: number;
  durationLabel: string;
  sampleRate: string;
  bitDepth: string;
  loudness: string;
  tags: string[];
  software: string[];
  description: string;
  waveformPeaks: number[];
  synthPreset: 'spot-institucional' | 'paisagem-binaural' | 'vinheta-podcast';
}

export interface InteractiveProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'interactive';
  badge: string;
  engine: string;
  fpsTarget: string;
  tags: string[];
  software: string[];
  description: string;
  academicContext: string;
  demoUrl: string;
  repoUrl: string;
  iframeUrl?: string;
  embedMode: 'synesthesia-canvas' | 'orbital-pong';
  controlsHint: string;
}
