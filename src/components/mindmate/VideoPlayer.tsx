import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, Youtube, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface VideoSource {
  videoUrl: string;
  poster?: string;
  youtubeId?: string;
  title: string;
}

/**
 * Reliable HTML5 video player with:
 *  - always-responsive custom play/pause overlay
 *  - graceful fallback to a YouTube embed when the MP4 source fails to load
 *  - manual "Switch to YouTube" toggle
 */
export function VideoPlayer({ source, onEnded }: { source: VideoSource; onEnded?: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errored, setErrored] = useState(false);
  const [useYouTube, setUseYouTube] = useState(false);

  // Reset state when the source changes
  useEffect(() => {
    setPlaying(false);
    setProgress(0);
    setDuration(0);
    setErrored(false);
    setUseYouTube(false);
  }, [source.videoUrl, source.youtubeId]);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      if (v.paused) {
        await v.play();
        setPlaying(true);
      } else {
        v.pause();
        setPlaying(false);
      }
    } catch {
      // Autoplay or load error → fall back to YouTube if available
      if (source.youtubeId) setUseYouTube(true);
      else setErrored(true);
    }
  };

  const restart = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const goFullscreen = () => {
    const v = videoRef.current;
    if (v?.requestFullscreen) v.requestFullscreen().catch(() => {});
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    v.currentTime = (Number(e.target.value) / 100) * duration;
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  // YouTube fallback view
  if (useYouTube && source.youtubeId) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[var(--shadow-glow)] ring-1 ring-border/50">
        <iframe
          key={source.youtubeId}
          src={`https://www.youtube.com/embed/${source.youtubeId}?rel=0&modestbranding=1&autoplay=1`}
          title={source.title}
          className="h-full w-full"
          allow="accelerated-2d-canvas; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <button
          onClick={() => setUseYouTube(false)}
          className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur hover:bg-black/80"
        >
          Back to HD player
        </button>
      </div>
    );
  }

  return (
    <div className="group relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[var(--shadow-glow)] ring-1 ring-border/50">
      <video
        ref={videoRef}
        key={source.videoUrl}
        src={source.videoUrl}
        poster={source.poster}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => { setPlaying(false); onEnded?.(); }}
        onError={() => setErrored(true)}
        className="h-full w-full cursor-pointer bg-black object-cover"
      />

      {/* Center play/pause — always responsive */}
      <AnimatePresence>
        {!playing && !errored && (
          <motion.button
            key="big-play"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={togglePlay}
            aria-label="Play video"
            className="absolute inset-0 z-10 m-auto grid h-20 w-20 place-items-center rounded-full bg-white/95 text-foreground shadow-2xl ring-4 ring-white/30"
          >
            <Play className="ml-1 h-8 w-8 fill-current" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Error / fallback overlay */}
      {errored && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/85 p-6 text-center text-white">
          <div>
            <AlertTriangle className="mx-auto mb-2 h-8 w-8 text-amber-400" />
            <p className="text-sm font-medium">This video couldn't be loaded.</p>
            <p className="mt-1 text-xs text-white/70">The HD stream may be blocked or offline.</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {source.youtubeId && (
                <Button size="sm" onClick={() => { setErrored(false); setUseYouTube(true); }} className="bg-red-600 hover:bg-red-500">
                  <Youtube className="mr-1.5 h-4 w-4" /> Watch on YouTube
                </Button>
              )}
              <Button size="sm" variant="secondary" onClick={() => { setErrored(false); videoRef.current?.load(); }}>
                <RotateCcw className="mr-1.5 h-4 w-4" /> Retry
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Custom controls bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 opacity-100 transition-opacity">
        <div className="pointer-events-auto flex items-center gap-2 text-white">
          <button
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30 active:scale-95"
          >
            {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
          </button>
          <button onClick={restart} aria-label="Restart" className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30 active:scale-95">
            <RotateCcw className="h-4 w-4" />
          </button>
          <span className="ml-1 hidden text-xs tabular-nums text-white/80 sm:inline">
            {fmt(progress)} / {fmt(duration)}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={duration ? (progress / duration) * 100 : 0}
            onChange={seek}
            aria-label="Seek"
            className="mx-1 h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/25 accent-white [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />
          <button onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30 active:scale-95">
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          {source.youtubeId && (
            <button
              onClick={() => setUseYouTube(true)}
              aria-label="Watch on YouTube"
              title="Watch on YouTube"
              className="grid h-9 w-9 place-items-center rounded-full bg-red-600/90 backdrop-blur transition hover:bg-red-500 active:scale-95"
            >
              <Youtube className="h-4 w-4" />
            </button>
          )}
          <button onClick={goFullscreen} aria-label="Fullscreen" className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30 active:scale-95">
            <Maximize className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}