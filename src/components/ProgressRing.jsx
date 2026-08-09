export default function ProgressRing({ value = 18, label = 'complete' }) {
  const r = 26, c = 2 * Math.PI * r, dash = c * value / 100
  return <div className="progress-ring" style={{'--dash': `${dash}px`, '--circ': `${c}px`}}>
    <svg viewBox="0 0 64 64"><circle className="ring-bg" cx="32" cy="32" r={r}/><circle className="ring-value" cx="32" cy="32" r={r}/></svg>
    <div><b>{value}%</b><small>{label}</small></div>
  </div>
}
