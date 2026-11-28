import { Award, BookOpenCheck, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function EducationSection() {
  const { education, achievements } = PORTFOLIO_DATA;

  return (
    <section id="education" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Section 05
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Education &amp; Achievements
          </h2>
        </div>

        {/* Education Subsection */}
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <GraduationCap className="h-5 w-5 text-indigo-600" />
            Education
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {education.map((edu) => (
              <article
                key={edu.degree}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700">
                    {edu.startDate ? `${edu.startDate} – ` : ""}
                    {edu.expectedGraduation}
                  </span>
                  {edu.currentYear && (
                    <span className="text-xs font-medium text-slate-500">{edu.currentYear}</span>
                  )}
                </div>
                <h4 className="mt-3 text-base font-bold text-slate-900">{edu.degree}</h4>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {edu.institution} · {edu.location}
                </p>
                <p className="mt-2 text-sm text-slate-600">{edu.focus}</p>
                <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-400">
                  {edu.sourceNote}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements Subsection */}
        <div className="mt-10">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Award className="h-5 w-5 text-indigo-600" />
            Certifications &amp; Achievements
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                      <BookOpenCheck className="h-3.5 w-3.5 text-indigo-600" />
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{item.date}</span>
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h4>
                  <p className="mt-1 text-xs font-medium text-indigo-600">{item.issuer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
                {item.verificationNote && (
                  <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-400">
                    {item.verificationNote}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
