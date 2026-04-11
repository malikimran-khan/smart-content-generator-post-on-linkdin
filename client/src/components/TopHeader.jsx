import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Sparkles, ExternalLink, Menu } from "lucide-react";

const titles = {
  "/": { title: "Dashboard", subtitle: "Create AI-powered LinkedIn posts" },
  "/preview": { title: "Review & publish", subtitle: "Edit your draft before posting" },
  "/status": { title: "Activity", subtitle: "Generation and publish status" },
};

const TopHeader = ({ onMenuClick }) => {
  const { pathname } = useLocation();
  const meta = titles[pathname] || titles["/"];

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border bg-brand-bg/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-brand-muted hover:bg-slate-100 hover:text-brand-text lg:hidden"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 items-center gap-3 lg:hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg gradient-brand">
              <Sparkles className="h-4 w-4 text-white" aria-hidden />
            </div>
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold text-brand-text md:text-lg">
              {meta.title}
            </h1>
            <p className="hidden truncate text-xs text-brand-muted sm:block">{meta.subtitle}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <span className="hidden rounded-full border border-brand-border bg-white px-3 py-1 text-xs font-medium text-brand-muted shadow-sm md:inline-flex">
            AI + LangChain
          </span>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-white px-3 py-2 text-sm font-medium text-brand-text shadow-sm transition-colors hover:border-brand-primary/30 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
          >
            <span className="hidden sm:inline">LinkedIn</span>
            <ExternalLink className="h-4 w-4 text-brand-primary" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
