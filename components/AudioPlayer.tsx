"use client";

import classNames from "classnames";
import { useEffect, useRef, useState } from "react";

type PlayerProps = {
  src: string;
  title: string;
};

export function AudioPlayer({ src, title }: PlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState("0:00");
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoaded = () => {
      if (!audio.duration || Number.isNaN(audio.duration)) return;
      setDuration(formatTime(audio.duration));
    };

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", handleLoaded);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    const canvas = canvasRef.current;
    if (!audio || !canvas) return;

    let raf = 0;
    let context: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let source: MediaElementAudioSourceNode | null = null;
    const bufferLength = 128;
    const dataArray = new Uint8Array(bufferLength);

    const resizeCanvas = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width);
      canvas.height = Math.round(height);
    };

    resizeCanvas();

    const draw = () => {
      if (!canvas || !analyser) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      analyser.getByteFrequencyData(dataArray);
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const barWidth = (width / bufferLength) * 1.2;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const value = dataArray[i] / 255;
        const barHeight = value * height * 0.7 + height * 0.1;
        const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
        gradient.addColorStop(0, "#0f172a");
        gradient.addColorStop(0.65, "#1e5f74");
        gradient.addColorStop(1, "#4cb5ae");
        ctx.fillStyle = gradient;
        ctx.fillRect(x, height - barHeight, barWidth * 0.9, barHeight);
        x += barWidth;
      }
      raf = requestAnimationFrame(draw);
    };

    const setupAnalyser = async () => {
      if (context) return;
      context = new AudioContext();
      if (context.state === "suspended") {
        await context.resume();
      }
      analyser = context.createAnalyser();
      analyser.fftSize = bufferLength * 2;
      source = context.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(context.destination);
      draw();
    };

    const handlePlay = () => {
      void setupAnalyser();
      setIsPlaying(true);
    };

    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(raf);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      window.removeEventListener("resize", resizeCanvas);
      if (source) source.disconnect();
      if (analyser) analyser.disconnect();
      if (context) context.close();
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  };

  const handleScrub = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || Number.isNaN(audio.duration)) return;
    const { value } = event.target;
    const nextTime = (parseFloat(value) / 100) * audio.duration;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progressValue = (() => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || Number.isNaN(audio.duration)) return 0;
    return (currentTime / audio.duration) * 100;
  })();

  return (
    <div className="rounded-3xl bg-gradient-to-br from-dusk/60 via-dune/70 to-black/70 p-6 shadow-2xl ring-1 ring-white/5 backdrop-blur-lg">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlayback}
            className={classNames(
              "relative h-16 w-16 rounded-full border-2 border-jade/70 transition-colors duration-200",
              "flex items-center justify-center",
              isPlaying ? "bg-jade text-dune" : "bg-transparent text-jade"
            )}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <span className="flex gap-1">
                <span className="h-6 w-2 rounded bg-dune"></span>
                <span className="h-6 w-2 rounded bg-dune"></span>
              </span>
            ) : (
              <span className="ml-1 inline-block h-0 w-0 border-y-8 border-l-12 border-y-transparent border-l-jade"></span>
            )}
          </button>
          <div>
            <p className="font-display text-xl text-glow">{title}</p>
            <p className="text-sm text-slate-300">
              A luminous adhan-inspired melody curated for mindful moments.
            </p>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className="h-28 w-full rounded-2xl bg-slate-950/40"
          width={640}
          height={200}
        />

        <div className="flex flex-col gap-2">
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progressValue}
            onChange={handleScrub}
            className="h-1 w-full appearance-none rounded-full bg-slate-800 accent-jade"
          />
          <div className="flex justify-between text-xs font-medium text-slate-300">
            <span>{formatTime(currentTime)}</span>
            <span>{duration}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={src}
            download
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-jade to-teal px-5 py-2 text-sm font-semibold text-dune shadow-lg shadow-jade/20 transition-transform duration-200 hover:-translate-y-0.5"
          >
            Download Ringtone
          </a>
          <p className="text-sm text-slate-400">
            Tip: Long-press the download button on mobile to save directly to your device.
          </p>
        </div>
      </div>
      <audio ref={audioRef} src={src} preload="metadata" hidden></audio>
    </div>
  );
}

function formatTime(value: number) {
  if (!Number.isFinite(value)) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.round(value % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}
