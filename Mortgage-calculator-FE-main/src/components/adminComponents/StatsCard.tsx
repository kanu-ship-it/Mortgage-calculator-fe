interface Stat {
  label: string;
  value: string;
}

interface StatsGridProps {
  stats: Stat[];
}

interface StatsCardProps {
  label: string;
  value: string;
}

// StatsCard component
function StatsCard({ label, value }: Readonly<StatsCardProps>) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <p className="text-sm text-gray-600 mb-2">{label}</p>
      <p className="text-4xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

// Single default export: StatsGrid
export default function StatsGrid({ stats }: Readonly<StatsGridProps>) {
  return (
    <div className="grid grid-cols-3 gap-6 mb-8">
      {stats.map((stat) => (
        <StatsCard key={stat.label} label={stat.label} value={stat.value} />
      ))}
    </div>
  );
}