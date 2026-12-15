import React from 'react';
import WorkHero from '@/components/UI/WorkHero'
import ProjectTile, { type Project } from '@/components/UI/ProjectTile';

const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfolio Site',
    description:
      'A personal portfolio featuring a custom-built career timeline, responsive interfaces, and project showcases.',
    images: [],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    status: 'Completed',
    liveUrl: 'https://singhbadal0802-x1py.vercel.app/',
  },
  {
    id: 'expense-manager',
    title: 'Expense Manager',
    description:
      'An expense-tracking app that turns everyday transaction data into monthly spending insights.',
    images: [],
    technologies: ['Next.js', 'TypeScript'],
    status: 'In progress',
    liveUrl: 'https://expence-tracker-theta-nine.vercel.app/'
  },
];

const ProjectsPage = () => {
  return (
    <div className="mt-20 flex w-full flex-col gap-12 px-8 md:mt-32 lg:px-24">
      <WorkHero />
      <section
        id="project-list"
        className="flex flex-col gap-8 pb-16"
        aria-labelledby="projects-heading"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-500">
            Selected work
          </p>
          <h1
            id="projects-heading"
            className="text-3xl font-black tracking-tight text-stone-900 md:text-5xl"
          >
            Projects
          </h1>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectTile key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage