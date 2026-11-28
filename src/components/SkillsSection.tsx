import { ExternalLink, Link2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function SkillsSection() {
  const { skillCategories } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Section 02
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Every skill listed below is backed by verifiable implementation evidence. Click any
            skill to inspect its corresponding repository, source file, or pull request.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <h3 className="text-lg font-semibold text-slate-900">{group.category}</h3>
              <p className="mt-1 text-sm text-slate-600">{group.description}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <a
                    key={skill.name}
                    href={skill.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Verified via ${skill.evidenceLabel}`}
                    className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-2xs transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700"
                  >
                    <Link2 className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600" />
                    <span>{skill.name}</span>
                    <span className="border-l border-slate-200 pl-2 font-mono text-[11px] text-slate-500 group-hover:text-indigo-600">
                      {skill.evidenceLabel}
                    </span>
                    <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-indigo-600" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
