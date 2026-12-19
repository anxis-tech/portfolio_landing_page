"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { comparisonDuration, videoProjects, type VideoProject } from "@/data/video-projects";

const versions = [
  { label: "Antes", file: "antes" },
  { label: "Depois", file: "depois" },
] as const;

type PausePair = () => void;

function VideoComparison({
  project,
  activate,
}: {
  project: VideoProject;
  activate: (pause: PausePair) => void;
}) {
  const before = useRef<HTMLVideoElement>(null);
  const after = useRef<HTMLVideoElement>(null);
  const requested = useRef(false);
  const attempt = useRef(0);
  const position = useRef(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  const mediaPath = `/videos/${project.slug}`;

  useEffect(() => {
    const videos = [before.current, after.current];
    return () => {
      requested.current = false;
      attempt.current += 1;
      videos.forEach((video) => video?.pause());
    };
  }, []);

  function pause() {
    requested.current = false;
    attempt.current += 1;
    before.current?.pause();
    after.current?.pause();
    setPlaying(false);
  }

  function fail() {
    pause();
    setFailed(true);
  }

  function align(video: HTMLVideoElement, target: number) {
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      video.currentTime = Math.min(target, video.duration);
    }
  }

  function seek(target: number) {
    position.current = target;
    setTime(target);
    if (before.current) align(before.current, target);
    if (after.current) align(after.current, target);
  }

  function finishPlayback() {
    if (!requested.current) return;
    pause();
    position.current = comparisonDuration;
    setTime(comparisonDuration);

    for (const video of [before.current, after.current]) {
      if (video && !video.ended && video.currentTime !== comparisonDuration) {
        align(video, comparisonDuration);
      }
    }
  }

  function playMedia() {
    const generation = attempt.current;
    for (const video of [before.current, after.current]) {
      if (video?.paused) {
        void video.play().catch((error: unknown) => {
          if (generation !== attempt.current || !requested.current) return;
          if (error instanceof DOMException && error.name === "AbortError") return;
          fail();
        });
      }
    }
  }

  function togglePlayback() {
    if (requested.current) {
      pause();
      return;
    }
    const videos = [before.current, after.current];
    if (!videos[0] || !videos[1]) return;

    activate(pause);
    setFailed(false);
    if (position.current >= comparisonDuration || videos.some((video) => video?.ended)) seek(0);
    videos.forEach((video, index) => {
      if (video && (!video.hasAttribute("src") || video.error)) {
        video.preload = "auto";
        video.src = `${mediaPath}/${versions[index].file}.mp4`;
        video.load();
      }
    });
    requested.current = true;
    setPlaying(true);
    playMedia();
  }

  function toggleSound() {
    const next = !soundEnabled;
    if (after.current) after.current.muted = !next;
    setSoundEnabled(next);
  }

  function resumeWhenReady() {
    const master = before.current;
    const follower = after.current;
    if (!requested.current || !master || !follower) return;
    if (master.seeking || follower.seeking) return;
    if (
      master.readyState < HTMLMediaElement.HAVE_FUTURE_DATA ||
      follower.readyState < HTMLMediaElement.HAVE_FUTURE_DATA
    ) return;
    if (Math.abs(follower.currentTime - master.currentTime) > 0.12) {
      align(follower, master.currentTime);
    }
    playMedia();
  }

  function updatePosition() {
    const master = before.current;
    const follower = after.current;
    if (!requested.current || !master || !follower || master.seeking) return;
    if (master.currentTime >= comparisonDuration) {
      finishPlayback();
      return;
    }
    position.current = master.currentTime;
    setTime(master.currentTime);
    if (!follower.seeking && Math.abs(follower.currentTime - master.currentTime) > 0.15) {
      align(follower, master.currentTime);
    }
  }

  const buttonStyle = "inline-grid size-11 shrink-0 place-items-center rounded-full border border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";
  const titleId = `video-${project.slug}`;
  const playbackLabel = failed ? "Tentar reproduzir novamente" : playing ? "Pausar" : "Reproduzir";

  return (
    <article aria-labelledby={titleId} className="min-w-0">
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {versions.map(({ label, file }, index) => (
          <figure key={file} className="min-w-0">
            <figcaption className="mb-1.5 text-sm font-bold text-neutral-950">{label}</figcaption>
            <video
              ref={index === 0 ? before : after}
              aria-label={`${project.title} · ${label}`}
              className="block aspect-[9/16] w-full object-cover"
              poster={`${mediaPath}/${file}.jpg`}
              preload="none"
              playsInline
              muted={index === 0 || !soundEnabled}
              disablePictureInPicture
              onLoadedMetadata={(event) => align(event.currentTarget, position.current)}
              onWaiting={() => {
                if (requested.current) (index === 0 ? after : before).current?.pause();
              }}
              onCanPlay={resumeWhenReady}
              onSeeked={resumeWhenReady}
              onTimeUpdate={index === 0 ? updatePosition : undefined}
              onEnded={(event) => {
                if (event.currentTarget.ended) finishPlayback();
              }}
              onError={fail}
            />
          </figure>
        ))}
      </div>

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
  const activePause = useRef<PausePair | null>(null);

  return (
    <div className="mx-auto grid max-w-5xl gap-x-6 gap-y-8 md:grid-cols-2">
      {videoProjects.map((project) => (
        <VideoComparison
          key={project.slug}
          project={project}
          activate={(pause) => {
            activePause.current?.();
            activePause.current = pause;
          }}
        />
      ))}
    </div>
  );
}
