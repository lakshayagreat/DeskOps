export default function Logo({ small = false }) {
  return (
    <div className={`flex items-center ${small ? "justify-center" : "gap-2"}`}>
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-white font-heading font-extrabold shadow-sm">
        D
      </div>
      {!small && (
        <span className="font-heading text-xl font-extrabold tracking-tight text-slate-800 dark:text-white">
          Desk<span className="text-accent">Ops</span>
        </span>
      )}
    </div>
  );
}
