import { Code2, ExternalLink, Github, Globe, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section id="projects" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Section 04
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Technical Projects
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Three original engineering projects from my GitHub repositories, documented with
            problem statements, system architecture, individual contributions, and live deployments.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 shadow-xs"
            >
              {/* Header */}
              <div className="border-b border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      <Layers className="h-4 w-4" />
                      <span>
                        Case Study 0{index + 1} · {project.category}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-600">{project.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.links.keyCodeFile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      {project.links.keyCodeFile.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {project.overview}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Case Study Details */}
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
                <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    Problem Statement
                  </h4>
                  <dl className="space-y-2.5 text-sm text-slate-600">
                    <div>
                      <dt className="font-semibold text-slate-800">Core Problem</dt>
                      <dd className="mt-0.5">{project.problemStatement.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-800">Target Users</dt>
                      <dd className="mt-0.5">{project.problemStatement.whoExperiencesIt}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-800">Why It Matters</dt>
                      <dd className="mt-0.5">{project.problemStatement.whyItMatters}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-800">Prior Limitations</dt>
                      <dd className="mt-0.5">{project.problemStatement.priorLimitations}</dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    Solution Architecture
                  </h4>
                  <p className="text-sm text-slate-600">{project.solutionArchitecture.howItWorks}</p>
                  <div>
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-800">
                      Main Components
                    </h5>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-slate-600">
                      {project.solutionArchitecture.mainComponents.map((comp, i) => (
                        <li key={i}>{comp}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                    <span className="font-semibold">Data Flow: </span>
                    <span className="font-mono">{project.solutionArchitecture.dataFlow}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong className="text-slate-800">Key Technical Decision: </strong>
                    {project.solutionArchitecture.technicalDecisions}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    Individual Contribution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.individualContribution}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    Verified Outcomes &amp; Documentation
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-600">
                    {project.verifiedOutcomes.map((outcome, i) => (
                      <li key={i}>{outcome}</li>
                    ))}
                  </ul>
                  {project.links.readme && (
                    <a
                      href={project.links.readme}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      Read Project README
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
