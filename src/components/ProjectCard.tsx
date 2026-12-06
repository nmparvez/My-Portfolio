import Image from "next/image";
import type { Project } from "@/data/site";

/** Editorial project card — Figma component "Project Card / Editorial". */
export default function ProjectCard({ project }: { project: Project }) {
  const Wrapper = project.href ? "a" : "div";
  return (
    <Wrapper {...(project.href ? { href: project.href } : {})} className="group flex flex-col gap-5">
      <div
        className="relative aspect-[560/400] overflow-hidden rounded-lg transition-transform duration-700 ease-out-expo group-hover:scale-[0.985]"
        style={{ backgroundColor: project.tint }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} screens`}
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
        ) : (
          <>
          {/* Screen mock — replace with a real project image */}
          <div className="absolute inset-x-[10.7%] top-[17.5%] h-[72.5%] rounded-md bg-surface shadow-card transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:scale-[1.03]">
            <div className="absolute left-[5.5%] top-[8%] h-[3.5%] w-[27%] rounded bg-ink" />
            <div className="absolute left-[5.5%] top-[17%] h-[2.8%] w-[45%] rounded bg-line" />
            <div className="absolute left-[5.5%] top-[29%] h-[31%] w-[41%] rounded bg-[#F2F2EE]" />
            <div className="absolute left-[49%] top-[29%] h-[31%] w-[45.5%] rounded bg-[#F2F2EE]" />
            <div className="absolute left-[5.5%] top-[65.5%] h-[3.5%] w-[89%] rounded bg-[#E6E6E1]" />
            <div className="absolute left-[5.5%] top-[73%] h-[3.5%] w-[68%] rounded bg-[#E6E6E1]" />
            <div className="absolute left-[5.5%] top-[80.5%] h-[3.5%] w-[77%] rounded bg-[#E6E6E1]" />
          </div>
          </>
        )}
        {project.href ? (
          <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-ink text-white opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100" aria-hidden>
            ↑
          </span>
        ) : (
          <span className="absolute left-5 top-5 rounded-full bg-surface/90 px-3 py-1.5 font-mono text-micro text-muted backdrop-blur">CASE STUDY SOON</span>
        )}
      </div>
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-h3 font-medium">{project.title}</h3>
          <p className="text-body-sm text-muted">{project.desc}</p>
        </div>
        <span className="font-mono text-label text-muted">{project.year}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs">{t}</span>
        ))}
      </div>
    </Wrapper>
  );
}
