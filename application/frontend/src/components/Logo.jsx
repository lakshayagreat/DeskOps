export default function Logo({ small = false }) {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-white font-heading font-extrabold">D</div>
      {!small && (
        <span className="font-heading text-xl font-extrabold tracking-tight">
          Desk<span className="text-accent">Ops</span>
        </span>
      )}
    </div>
  );
}
