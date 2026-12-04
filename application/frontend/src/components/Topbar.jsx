import ThemeToggle from "./ThemeToggle";

export default function Topbar({ title = "Dashboard" }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-heading text-lg font-bold">{title}</h1>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-bold text-white">LS</div>
      </div>
    </header>
  );
}
