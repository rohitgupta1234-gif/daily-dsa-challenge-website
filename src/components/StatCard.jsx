export default function StatCard({ icon, value, label, tone='' }) {
  return <div className={`stat-card ${tone}`}><div className="stat-icon">{icon}</div><div><strong>{value}</strong><span>{label}</span></div></div>
}
