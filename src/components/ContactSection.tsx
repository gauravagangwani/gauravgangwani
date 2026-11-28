import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ContactSection() {
  const { personal } = PORTFOLIO_DATA;

  const contactItems = [
    {
      label: "Professional Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
      external: false,
      description: "Direct email from verified résumé.",
    },
    {
      label: "GitHub Profile",
      value: `github.com/${personal.githubUsername}`,
      href: personal.githubUrl,
      icon: Github,
      external: true,
      description: "Matches S&AI Edge AI PR author account.",
    },
    {
      label: "LinkedIn Profile",
      value: "linkedin.com/in/gauravagangwani",
      href: personal.linkedinUrl,
      icon: Linkedin,
      external: true,
      description: "Professional profile and background.",
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Section 06
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Contact
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Available for software engineering internships, applied AI projects, and open-source
            collaboration.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-indigo-600" />
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-indigo-600" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">{item.label}</h3>
                  <p className="mt-1 break-all font-mono text-xs font-medium text-indigo-700">
                    {item.value}
                  </p>
                </div>
                <p className="mt-3 text-xs text-slate-500">{item.description}</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
