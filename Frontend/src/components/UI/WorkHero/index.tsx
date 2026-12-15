"use client";

import React, { useEffect, useState } from "react";

const VIDEO_SOURCES = ["laptop", "web-developer", "work-hero"] as const;

/**
 * Picks a random hero video on the client only.
 * Avoided during SSR to prevent a hydration mismatch between
 * server-rendered and client-rendered <video src>.
 */
function useRandomHeroVideo(sources: readonly string[]) {
  const [videoFile, setVideoFile] = useState<string | null>(null);

  useEffect(() => {
    const index = Math.floor(Math.random() * sources.length);
    setVideoFile(sources[index]);
  }, [sources]);

  return videoFile;
}

const WorkHero = () => {
  const videoFile = useRandomHeroVideo(VIDEO_SOURCES);

  return (
    <section className="flex w-full flex-col gap-8 overflow-hidden rounded-2xl border border-stone-200 bg-gradient-to-br from-[#ccd5ae] to-stone-100 p-6 shadow-md shadow-stone-900/10 md:flex-row md:items-center md:gap-10 md:p-10">
      <div className="flex flex-1 flex-col items-start gap-5">
        <span className="rounded-full border border-stone-300 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-stone-600">
          Project showcase
        </span>
        <h1 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-stone-900 md:text-4xl lg:text-5xl">
          Ideas shaped into{" "}
          <span className="text-stone-500">digital experiences.</span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-stone-600 md:text-base">
          A selection of projects built with care, curiosity, and a focus on
          solving real problems.
        </p>
        <a
          href="#project-list"
          className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700"
        >
          Browse projects
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>

      <div className="relative flex h-80 min-w-[230px] overflow-hidden rounded-[30%_70%_60%_40%/30%_30%_70%_70%] bg-white shadow-xl/30 transition-all duration-600 ease-in-out">
        {videoFile && (
          <video
            className="h-full w-full object-cover motion-reduce:hidden"
            muted
            autoPlay
            loop
            playsInline
            src={`/${videoFile}.mp4`}
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
};

export default WorkHero;
