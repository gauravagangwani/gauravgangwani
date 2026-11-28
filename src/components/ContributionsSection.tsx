"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CircleDot,
  ExternalLink,
  FileCode2,
  GitPullRequest,
  XCircle,
} from "lucide-react";
import { PORTFOLIO_DATA, PRStatus } from "@/data/portfolio";

type FilterState = "all" | PRStatus;

function StatusBadge({ status }: { status: PRStatus }) {
  if (status === "merged") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 ring-1 ring-purple-200">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Merged
      </span>
    );
  }
  if (status === "open") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
        <CircleDot className="h-3.5 w-3.5" />
        Open
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
      <XCircle className="h-3.5 w-3.5" />
      Closed (Unmerged)
    </span>
  );
}

export function ContributionsSection() {
  const { saiContributions } = PORTFOLIO_DATA;
  const { summary, pullRequests } = saiContributions;
  const [filter, setFilter] = useState<FilterState>("all");

  const filtered =
    filter === "all" ? pullRequests : pullRequests.filter((pr) => pr.status === filter);

  return (
    <section id="contributions" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Section 03 · Highest-Weighted Evaluation Component
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              S&amp;AI Open-Source Contributions
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Verified pull requests authored by{" "}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs font-semibold text-slate-800">
                gauravagangwani
              </code>{" "}
              from fork{" "}
              <a
                href={saiContributions.forkRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
              >
                gauravagangwani/edgeai-for-beginners
              </a>{" "}
              to{" "}
              <a
                href={saiContributions.upstreamRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
              >
                S-AI-Projects/edgeai-for-beginners
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={saiContributions.forkRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Fork Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={saiContributions.authorFilterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
            >
              Official GitHub PR Query
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Verified PRs
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{summary.totalVerified}</p>
            <p className="mt-1 text-xs text-slate-500">{summary.uniqueTasksCovered}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 shadow-2xs">
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
              Open PRs
            </p>
            <p className="mt-1 text-2xl font-bold text-emerald-800">{summary.open}</p>
            <p className="mt-1 text-xs text-emerald-700">Active standardized submissions</p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 shadow-2xs">
            <p className="text-xs font-medium uppercase tracking-wider text-rose-700">
              Closed PRs
            </p>
            <p className="mt-1 text-2xl font-bold text-rose-800">{summary.closed}</p>
            <p className="mt-1 text-xs text-rose-700">Superseded earlier drafts</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Merged PRs
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{summary.merged}</p>
            <p className="mt-1 text-xs text-slate-500">Verified via GitHub API</p>
          </div>
        </div>

        <p className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
          <strong>Record Note:</strong> {summary.note}
        </p>

        {/* Status Filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter pull requests by status">
          {(
            [
              { key: "all", label: `All PRs (${summary.totalVerified})` },
              { key: "open", label: `Open (${summary.open})` },
              { key: "closed", label: `Closed (${summary.closed})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                filter === tab.key
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* PR Cards */}
        <div className="mt-6 space-y-5">
          {filtered.map((pr) => (
            <article
              key={pr.prNumber}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
                      {pr.taskId}
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-500">
                      PR #{pr.prNumber}
                    </span>
                    <StatusBadge status={pr.status} />
                    <span className="text-xs text-slate-500">{pr.module}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{pr.title}</h3>
                </div>

                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                >
                  <GitPullRequest className="h-3.5 w-3.5" />
                  View PR #{pr.prNumber}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 text-sm md:grid-cols-3">
                <div>
                  <h4 className="font-semibold text-slate-900">Problem Addressed</h4>
                  <p className="mt-1 text-slate-600 leading-relaxed">{pr.problemAddressed}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Code Modifications</h4>
                  <p className="mt-1 text-slate-600 leading-relaxed">{pr.codeModifications}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Technical Rationale</h4>
                  <p className="mt-1 text-slate-600 leading-relaxed">{pr.technicalRationale}</p>
                  {pr.supersededByPr && (
                    <p className="mt-1.5 font-mono text-xs text-amber-700">
                      Superseded by active PR #{pr.supersededByPr}.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-1.5">
                  <FileCode2 className="h-3.5 w-3.5 text-slate-400" />
                  <span className="font-medium text-slate-700">
                    {pr.changedFilesCount} files (+{pr.additions}/-{pr.deletions}):
                  </span>
                  {pr.filesModified.map((file) => (
                    <code
                      key={file}
                      className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {file}
                    </code>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  Branch: {pr.branch}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
