"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { comparisonDuration, videoProjects, type VideoProject } from "@/data/video-projects";

function VideoComparison({
  project,
  activate,
}: {
  project: VideoProject;
  activate: (video: HTMLVideoElement) => void;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const pendingSeek = useRef<number | null>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  const mediaPath = `/videos/${project.slug}`;

  useEffect(() => {
    const video = player.current;
    return () => video?.pause();
  }, []);

  function fail() {
    setPlaying(false);
    setFailed(true);
  }

  function seek(target: number) {
    const video = player.current;
    if (video && video.readyState >= HTMLMediaElement.HAVE_METADATA && !video.error) {
      video.currentTime = Math.min(target, video.duration);
    } else {
      // Remember a position chosen before the first play without loading the MP4.
      pendingSeek.current = target;
      setTime(target);
    }
  }

  function updatePosition(video: HTMLVideoElement) {
    if (pendingSeek.current === null) {
      setTime(Math.min(video.currentTime, comparisonDuration));
    }
  }

  function togglePlayback() {
    const video = player.current;
    if (!video) return;
    if (!video.paused && !video.ended) {
      video.pause();
      return;
    }

    activate(video);
    setFailed(false);
    if (video.ended || (pendingSeek.current ?? video.currentTime) >= comparisonDuration) seek(0);

    if (!video.hasAttribute("src") || video.error) {
      pendingSeek.current ??= video.currentTime;
      video.src = `${mediaPath}/comparativo.mp4`;
    }

    // Keep play in the click handler so the browser can use its user activation.
    void video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      fail();
    });
  }

  function toggleSound() {
    const video = player.current;
    if (video) video.muted = !video.muted;
  }

  const buttonStyle = "inline-grid size-11 shrink-0 place-items-center rounded-full border border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";
  const titleId = `video-${project.slug}`;
  const playbackLabel = failed ? "Tentar reproduzir novamente" : playing ? "Pausar" : "Reproduzir";

  return (
    <article aria-labelledby={titleId} className="min-w-0">
      <figure>
        <figcaption className="mb-1.5 grid grid-cols-2 text-sm font-bold text-neutral-950">
          <span>Antes</span>
          <span className="pl-2">Depois</span>
        </figcaption>
        <div className="relative">
          <video
            ref={player}
            aria-label={`${project.title} · Antes à esquerda e Depois à direita`}
            className="block h-auto w-full object-contain"
            width={720}
            height={640}
            poster={`${mediaPath}/comparativo.jpg`}
            preload="none"
            playsInline
            muted={!soundEnabled}
            disablePictureInPicture
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              const target = pendingSeek.current;
              pendingSeek.current = null;
              if (target !== null && target !== video.currentTime) seek(target);
              updatePosition(video);
            }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(event) => updatePosition(event.currentTarget)}
            onSeeked={(event) => updatePosition(event.currentTarget)}
            onEnded={(event) => {
              setPlaying(false);
              updatePosition(event.currentTarget);
            }}
            onVolumeChange={(event) => setSoundEnabled(!event.currentTarget.muted)}
            onError={fail}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#d8ff7c]"
          />
        </div>
      </figure>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          className={`${buttonStyle} bg-[#d8ff7c] text-neutral-950`}
          onClick={togglePlayback}
          aria-label={`${playbackLabel} · ${project.title}`}
          title={playbackLabel}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
        <label className="flex min-w-0 flex-1 items-center gap-2 text-xs text-neutral-700">
          <span className="sr-only">Posição das duas versões de {project.title}</span>
          <input
            type="range"
            min={0}
            max={comparisonDuration}
            step={0.1}
            value={time}
            onChange={(event) => seek(Number(event.target.value))}
            aria-valuetext={`${time.toFixed(1).replace(".", ",")} segundos de ${comparisonDuration}`}
            className="h-11 w-full min-w-0 flex-1 accent-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950"
          />
          <span className="shrink-0 tabular-nums" aria-hidden="true">{Math.floor(time)} / {comparisonDuration} s</span>
        </label>
        <button
          type="button"
          className={`${buttonStyle} text-neutral-950`}
          onClick={toggleSound}
          aria-label={`Som do Depois · ${project.title}`}
          aria-pressed={soundEnabled}
          title={soundEnabled ? "Desativar som" : "Ativar som"}
        >
          {soundEnabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
        </button>
      </div>
      {failed && <p role="status" className="mt-3 text-sm text-neutral-700">Não foi possível carregar a comparação.</p>}

      <h2 id={titleId} className="mt-2 text-base font-semibold text-neutral-950">{project.title}</h2>
      <p className="mt-1 text-sm text-neutral-600">{project.description}</p>

      <details className="mt-2 border-t border-neutral-200 text-sm leading-relaxed text-neutral-700">
        <summary className="w-fit cursor-pointer py-2 font-semibold text-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950">Fontes e licenças</summary>
        <p className="mb-2">O Antes usa as tomadas sincronizadas com o Depois e reenquadradas em formato vertical.</p>
        <p className="mb-3">{project.creditText}</p>
        <ul className="space-y-2">
          {[...project.sources, ...project.licenses].map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="underline underline-offset-4">{label}</a>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

export function VideoComparisons() {
  const activePlayer = useRef<HTMLVideoElement | null>(null);

  return (
    <div className="mx-auto grid max-w-5xl gap-x-6 gap-y-8 md:grid-cols-2">
      {videoProjects.map((project) => (
        <VideoComparison
          key={project.slug}
          project={project}
          activate={(video) => {
            if (activePlayer.current === video) return;
            activePlayer.current?.pause();
            activePlayer.current = video;
          }}
        />
      ))}
    </div>
  );
}
