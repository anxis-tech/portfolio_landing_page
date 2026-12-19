"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { comparisonDuration, videoProjects, type VideoProject } from "@/data/video-projects";

const versions = [
  { label: "Antes", file: "antes" },
  { label: "Depois", file: "depois" },
] as const;

type Version = 0 | 1;
type Audio = "off" | Version;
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
  const [visible, setVisible] = useState<Version>(1);
  const [audio, setAudio] = useState<Audio>("off");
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

  function changeAudio(next: Audio) {
    // Mute both first so changing versions cannot briefly mix both tracks.
    if (before.current) before.current.muted = true;
    if (after.current) after.current.muted = true;
    if (next === 0 && before.current) before.current.muted = false;
    if (next === 1 && after.current) after.current.muted = false;
    setAudio(next);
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

  const buttonStyle = "min-h-11 rounded-full border border-neutral-300 px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";
  const titleId = `video-${project.slug}`;

  return (
    <article aria-labelledby={titleId} className="rounded-3xl border border-neutral-200 bg-white p-4 sm:p-7">
      <h2 id={titleId} className="font-serif-editorial text-2xl text-neutral-950 sm:text-3xl">{project.title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600">{project.description}</p>

      <div role="group" aria-label={`Versão exibida de ${project.title}`} className="mt-5 flex gap-2 md:hidden">
        {versions.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={visible === index}
            className={`${buttonStyle} ${visible === index ? "bg-neutral-950 text-white" : "bg-white"}`}
            onClick={() => setVisible(index === 0 ? 0 : 1)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="relative mt-4 grid gap-4 md:grid-cols-2">
        {versions.map(({ label, file }, index) => (
          <figure
            key={file}
            className={`relative min-w-0 ${visible === index ? "" : "absolute inset-0 opacity-0 md:relative md:inset-auto md:opacity-100"}`}
          >
            <figcaption className="hidden bg-white px-1 pb-2 text-sm font-medium text-neutral-950 md:block">
              {label}
            </figcaption>
            <div className="overflow-hidden rounded-2xl bg-neutral-950">
              <video
                ref={index === 0 ? before : after}
                aria-label={`${project.title} · ${label}`}
                className="mx-auto block aspect-[9/16] w-full max-w-[18rem] object-contain"
                poster={`${mediaPath}/${file}.jpg`}
                preload="none"
                playsInline
                muted={audio !== index}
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
            </div>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={`${buttonStyle} inline-flex items-center gap-2 bg-[#d8ff7c] text-neutral-950`}
          onClick={togglePlayback}
          aria-label={`${failed ? "Tentar reproduzir novamente" : playing ? "Pausar" : "Reproduzir"} · ${project.title}`}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {failed ? "Tentar novamente" : playing ? "Pausar" : "Reproduzir"}
        </button>
        <label className="flex min-w-[12rem] flex-1 items-center gap-3 text-sm text-neutral-700">
          <span className="sr-only">Posição das duas versões de {project.title}</span>
          <input
            type="range"
            min={0}
            max={comparisonDuration}
            step={0.1}
            value={time}
            onChange={(event) => seek(Number(event.target.value))}
            aria-valuetext={`${time.toFixed(1).replace(".", ",")} segundos de ${comparisonDuration}`}
            className="h-11 min-w-0 flex-1 accent-neutral-950"
          />
          <span className="shrink-0 tabular-nums" aria-hidden="true">{Math.floor(time)} / {comparisonDuration} s</span>
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-700">
          Som <span className="sr-only">de {project.title}</span>
          <select
            className={`${buttonStyle} bg-white`}
            value={audio}
            onChange={(event) => {
              const value = event.target.value;
              changeAudio(value === "0" ? 0 : value === "1" ? 1 : "off");
            }}
          >
            <option value="off">Sem som</option>
            {project.beforeHasAudio && <option value={0}>Antes</option>}
            <option value={1}>Depois</option>
          </select>
        </label>
      </div>
      {failed && <p role="status" className="mt-3 text-sm text-neutral-700">Não foi possível carregar a comparação.</p>}

      <details className="mt-5 border-t border-neutral-200 pt-3 text-sm leading-relaxed text-neutral-700">
        <summary className="w-fit cursor-pointer py-2 font-semibold text-neutral-950">Fontes e licenças</summary>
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
    <div className="grid gap-8">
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
