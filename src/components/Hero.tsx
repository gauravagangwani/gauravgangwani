import { ArrowRight, GitPullRequest, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Hero() {
  const { personal, saiContributions } = PORTFOLIO_DATA;

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-indigo-600">
            Academic &amp; Engineering Portfolio · S&amp;AI Open-Source Track
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {personal.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-slate-700 sm:text-xl">
            {personal.headline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            B.Tech Computer Science &amp; Artificial Intelligence (Newton School of Technology,
            2026–2030) · Former Software Development Intern at Aeternik Consultancy &amp;
            Technologies · Author of {saiContributions.summary.totalVerified} verified PRs to{" "}
            <a
              href={personal.saiUpstreamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-700"
            >
              S-AI-Projects/edgeai-for-beginners
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contributions"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
            >
              <GitPullRequest className="h-4 w-4" />
              S&amp;AI Contributions ({saiContributions.summary.totalVerified} PRs)
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-6 text-sm text-slate-600">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Mail className="h-4 w-4 text-slate-500" />
              {personal.email}
            </a>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Github className="h-4 w-4 text-slate-500" />
              github.com/{personal.githubUsername}
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Linkedin className="h-4 w-4 text-slate-500" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
