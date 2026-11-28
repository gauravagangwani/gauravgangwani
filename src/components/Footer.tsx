import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {personal.name}. Built with Next.js, TypeScript, and
          Tailwind CSS.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#about" className="hover:text-slate-800">
            About
          </a>
          <a href="#skills" className="hover:text-slate-800">
            Skills
          </a>
          <a href="#contributions" className="hover:text-slate-800">
            Contributions
          </a>
          <a href="#projects" className="hover:text-slate-800">
            Projects
          </a>
          <a href="#education" className="hover:text-slate-800">
            Education
          </a>
          <a href="#contact" className="hover:text-slate-800">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
