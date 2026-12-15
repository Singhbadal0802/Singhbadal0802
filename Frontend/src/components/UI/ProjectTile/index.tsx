"use client";

import Image from "next/image";
import { useState } from "react";

export type Project = {
  id: string;
  title: string;
  description: string;
  images: string[];
  technologies: string[];
  status: "In progress" | "Completed";
  liveUrl?: string;
};

type ProjectTileProps = {
  project: Project;
};

const ProjectTile = ({ project }: ProjectTileProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const hasImages = project.images.length > 0;

  const showPreviousImage = () => {
    setActiveImage((current) =>
      current === 0 ? project.images.length - 1 : current - 1,
    );
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % project.images.length);
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md shadow-stone-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#ccd5ae] via-stone-100 to-stone-200">
        {hasImages ? (
          <>
            <Image
              key={project.images[activeImage]}
              src={project.images[activeImage]}
              alt={`${project.title} screenshot ${activeImage + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
            {project.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPreviousImage}
                  aria-label={`Previous ${project.title} screenshot`}
                  className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-stone-800 shadow transition hover:bg-white"
                >
                  <span aria-hidden="true">&lsaquo;</span>
                </button>
                <button
                  type="button"
                  onClick={showNextImage}
                  aria-label={`Next ${project.title} screenshot`}
                  className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-stone-800 shadow transition hover:bg-white"
                >
                  <span aria-hidden="true">&rsaquo;</span>
                </button>
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                  {project.images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show screenshot ${index + 1}`}
                      aria-current={activeImage === index}
                      className={`h-2 rounded-full transition-all ${
                        activeImage === index
                          ? "w-5 bg-white"
                          : "w-2 bg-white/65"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-stone-700">
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">
              {project.title}
            </span>
            <span className="text-xs text-stone-500">
              Add screenshot paths to this project&apos;s images
            </span>
          </div>
        )}
        <span
          className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
            project.status === "Completed"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {project.status}
        </span>
      </div>

      <div className="flex h-full flex-col gap-4 p-5 md:p-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-stone-900">
            {project.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            {project.description}
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-stone-500">
            Technologies
          </h3>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li
                key={`${project.id}-${technology}`}
                className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-700"
          >
            View live
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectTile;
