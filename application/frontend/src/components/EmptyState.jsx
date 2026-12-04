export default function EmptyState({ icon: Icon, title, subtitle }) {
  return (
    <div className="grid place-items-center py-16 text-center">
      {Icon && <Icon size={40} className="mb-3 text-slate-400" />}
      <h4 className="font-heading font-bold">{title}</h4>
      {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
    </div>
  );
}
