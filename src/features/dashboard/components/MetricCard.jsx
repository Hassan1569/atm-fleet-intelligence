import Card from '../../../components/ui/Card';

export default function MetricCard({ title, value, icon: Icon, colorClass }) {
  return (
    <Card className="flex items-center gap-4">
      <div className={`p-3 rounded-lg ${colorClass}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-text-muted mb-1">{title}</p>
        <p className="text-2xl font-bold font-heading text-text-main">{value}</p>
      </div>
    </Card>
  );
}