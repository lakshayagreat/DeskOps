export default function Card({ title, action, children, className = "" }) {
  return (
    <div className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between">
          {title && <h3 className="font-heading text-base font-bold">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
