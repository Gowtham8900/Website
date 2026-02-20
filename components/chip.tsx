export function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-cyan-300/20 bg-gradient-to-r from-blue-500/10 to-teal-400/10 px-3 py-1 text-xs text-cyan-100 backdrop-blur-sm">
      {label}
    </span>
  );
}
