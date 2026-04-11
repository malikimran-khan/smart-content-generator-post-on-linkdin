import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, FileEdit, Activity, Sparkles } from "lucide-react";

const linkBase =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200";
const linkIdle = "text-slate-400 hover:bg-white/5 hover:text-white";
const linkActive = "bg-white/10 text-white shadow-inner";

const items = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/preview", label: "Review & publish", icon: FileEdit },
  { to: "/status", label: "Activity", icon: Activity },
];

const Sidebar = () => (
  <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-brand-navy text-white lg:flex">
    <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-brand shadow-lg shadow-brand-primary/30">
        <Sparkles className="h-5 w-5 text-white" aria-hidden />
      </div>
      <div>
        <p className="text-sm font-semibold tracking-tight">SmartPost AI</p>
        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
          LinkedIn Studio
        </p>
      </div>
    </div>

    <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Main">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkIdle}`
          }
        >
          <Icon className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>

    <div className="border-t border-white/10 p-4">
      <div className="rounded-xl bg-white/5 p-3">
        <p className="text-xs font-medium text-slate-300">Workflow</p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          Generate with LangChain → Preview → Post to LinkedIn
        </p>
      </div>
    </div>
  </aside>
);

export default Sidebar;
