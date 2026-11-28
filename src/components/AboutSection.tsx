import { Briefcase, Calendar } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function AboutSection() {
  const { personal, experience } = PORTFOLIO_DATA;

  return (
    <section id="about" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Section 01
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            About Me
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="space-y-4 text-base leading-relaxed text-slate-700">
            {personal.aboutMeParagraphs.map((sentence, idx) => (
              <p key={idx}>{sentence}</p>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Briefcase className="h-5 w-5 text-indigo-600" />
            Verified Experience &amp; Leadership
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {experience.map((item) => (
              <article
                key={item.role}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                </div>
                <h4 className="mt-2 text-base font-semibold text-slate-900">{item.role}</h4>
                <p className="text-sm font-medium text-indigo-600">{item.organization}</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc pl-4">
                  {item.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
