interface Props {
  pct: number;
  color?: string;
}

export default function ProgressBar({ pct, color = 'bg-yellow-500' }: Props) {
  return (
    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-100`}
        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
      />
    </div>
  );
}
