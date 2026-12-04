import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, LayoutDashboard, Ticket, PlusCircle, Users, Rocket, Server, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const pages = [
  { label: "Dashboard",          to: "/",             icon: LayoutDashboard, keywords: "home stats overview" },
  { label: "Tickets",            to: "/tickets",      icon: Ticket,          keywords: "list issues" },
  { label: "Create Ticket",      to: "/tickets/new",  icon: PlusCircle,      keywords: "new raise" },
  { label: "Users",              to: "/users",        icon: Users,           keywords: "people accounts roles" },
  { label: "Deployments",        to: "/deployments",  icon: Rocket,          keywords: "history releases versions" },
  { label: "Environments",       to: "/environments", icon: Server,          keywords: "dev uat prod status" },
];

export default function Topbar() {
  const nav = useNavigate();
  const location = useLocation();
  
  // Dynamic Title
  const currentTitle = 
    location.pathname === "/" ? "Dashboard" :
    location.pathname === "/tickets/new" ? "Create Ticket" :
    location.pathname.startsWith("/tickets/") ? "Ticket Details" :
    location.pathname === "/tickets" ? "Tickets" :
    location.pathname === "/users" ? "Users" :
    location.pathname === "/deployments" ? "Deployment History" :
    location.pathname === "/environments" ? "Environment Overview" : "DeskOps";

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const matches = q ? pages.filter(p => (p.label + " " + p.keywords).toLowerCase().includes(q.toLowerCase())) : pages;

  const go = (to) => { setIsSearchOpen(false); setQ(""); nav(to); };

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    if (matches.length === 1) return go(matches[0].to);
    setIsSearchOpen(false);
    nav(`/tickets?q=${encodeURIComponent(q.trim())}`);
    setQ("");
  };

  return (
    <header className="relative z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-900 shadow-sm">
      <h1 className="shrink-0 font-heading text-lg font-bold hidden sm:block">{currentTitle}</h1>

      <div className="flex flex-1 items-center justify-end sm:justify-center gap-4">
        {/* Collapsible Search Bar */}
        {isSearchOpen ? (
          <form onSubmit={submit} className="relative w-full max-w-md animate-in fade-in slide-in-from-right-4 duration-200">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onBlur={() => setTimeout(() => !q && setIsSearchOpen(false), 150)}
                placeholder="Search pages, tickets…"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-sm outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20 dark:border-slate-700 dark:bg-slate-800"
              />
              <button type="button" onClick={() => { setIsSearchOpen(false); setQ(""); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700">
                <X size={14} />
              </button>
            </div>
            
            {/* Dropdown */}
            <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
              <div className="max-h-72 overflow-y-auto py-1">
                {matches.length === 0 && (
                  <div className="px-3 py-3 text-sm text-slate-500">No page match — press Enter to search tickets.</div>
                )}
                {matches.map(m => (
                  <button type="button" key={m.to} onClick={() => go(m.to)}
                    className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                    <m.icon size={16} className="text-slate-500" /> {m.label}
                  </button>
                ))}
              </div>
              {q && (
                <div className="border-t border-slate-200 px-3 py-2 text-xs text-slate-500 dark:border-slate-700">
                  Press <kbd className="rounded bg-slate-200 px-1 dark:bg-slate-700">Enter</kbd> to search tickets for “{q}”
                </div>
              )}
            </div>
          </form>
        ) : (
          <button
            onClick={() => { setIsSearchOpen(true); setTimeout(() => inputRef.current?.focus(), 50); }}
            className="group flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-500 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 transition-all"
          >
            <Search size={16} className="text-slate-400 group-hover:text-accent" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-flex items-center gap-1 rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-700 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <ThemeToggle />
        <div className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-bold text-white shadow-sm">LS</div>
      </div>
    </header>
  );
}
