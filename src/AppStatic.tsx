import { ChevronDown, Plus } from 'lucide-react'
import './AppStatic.css'

function TopBar() {
  return (
    <header className="static-nav">
      <div className="static-brand">FLEXA</div>
      <div className="static-budget"><span>BUDGET:</span><strong>$0</strong></div>
      <div className="static-controls">
        <div className="static-currency"><span>USD</span><ChevronDown size={14} strokeWidth={1.75} /></div>
        <div className="static-avatar" id="pfp">AM</div>
      </div>
    </header>
  )
}

function ChartCard() {
  return (
    <section className="static-card">
      <div className="static-card-header">
        <div><p>SPENDING OVERVIEW</p><h1>Expense Breakdown</h1></div>
        <div className="static-card-actions">
          <div className="static-toggle"><span>Daily</span><span>Weekly</span><span className="active">Monthly</span></div>
          <div className="static-add"><Plus size={16} strokeWidth={1.75} /> Log Expense</div>
        </div>
      </div>

      <div className="static-chart-wrap">
        <svg viewBox="0 0 860 390" role="img" aria-label="Expense breakdown">
          {[80, 158, 236, 314].map((y) => <line key={y} x1="72" x2="836" y1={y} y2={y} stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 5" />)}
          <text x="58" y="84" textAnchor="end" className="static-axis-label">$1,500</text>
          <text x="58" y="162" textAnchor="end" className="static-axis-label">$1,125</text>
          <text x="58" y="240" textAnchor="end" className="static-axis-label">$750</text>
          <text x="58" y="318" textAnchor="end" className="static-axis-label">$375</text>
          <text x="58" y="346" textAnchor="end" className="static-axis-label">$0</text>
          <line x1="72" x2="836" y1="342" y2="342" stroke="#E4E4E7" strokeWidth="1" />

          <rect x="118" y="95" width="76" height="247" rx="3" fill="#2563EB" />
          <rect x="245" y="166" width="76" height="176" rx="3" fill="#2563EB" />
          <rect x="372" y="249" width="76" height="93" rx="3" fill="#2563EB" />
          <rect x="499" y="195" width="76" height="147" rx="3" fill="#2563EB" />
          <rect x="626" y="276" width="76" height="66" rx="3" fill="#2563EB" />
          <rect x="753" y="267" width="76" height="75" rx="3" fill="#2563EB" />

          <text x="156" y="372" textAnchor="middle" className="static-category-label">Housing</text>
          <text x="283" y="372" textAnchor="middle" className="static-category-label">Food</text>
          <text x="410" y="372" textAnchor="middle" className="static-category-label">Transport</text>
          <text x="537" y="372" textAnchor="middle" className="static-category-label">Shopping</text>
          <text x="664" y="372" textAnchor="middle" className="static-category-label">Utilities</text>
          <text x="791" y="372" textAnchor="middle" className="static-category-label">Other</text>
        </svg>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="static-shell">
      <TopBar />
      <main className="static-main"><ChartCard /></main>
    </div>
  )
}
