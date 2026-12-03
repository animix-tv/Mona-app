import { useState } from 'react'
import { ChevronDown, Plus, X } from 'lucide-react'
import './AppWireframe.css'

type Category = 'Housing' | 'Food' | 'Transport' | 'Shopping' | 'Utilities' | 'Other'
type CurrencyCode = 'USD' | 'NGN' | 'EUR' | 'GBP'

const categories: Category[] = ['Housing', 'Food', 'Transport', 'Shopping', 'Utilities', 'Other']
const currencies = {
  USD: { symbol: '$', code: 'USD', locale: 'en-US', rate: 1 },
  NGN: { symbol: '₦', code: 'NGN', locale: 'en-NG', rate: 1480 },
  EUR: { symbol: '€', code: 'EUR', locale: 'de-DE', rate: 0.92 },
  GBP: { symbol: '£', code: 'GBP', locale: 'en-GB', rate: 0.79 },
} as const

function BarChart({ values, currency, timeframe }: { values: Record<Category, number>; currency: CurrencyCode; timeframe: string }) {
  const [hovered, setHovered] = useState<Category | null>(null)
  const entries = categories.map(category => ({ category, value: values[category] }))
  const max = Math.max(...entries.map(entry => entry.value), 1) * 1.15
  const chart = { width: 860, height: 390, left: 72, right: 24, top: 18, bottom: 48 }
  const plotWidth = chart.width - chart.left - chart.right
  const plotHeight = chart.height - chart.top - chart.bottom
  const step = plotWidth / entries.length
  const barWidth = Math.min(76, step * .58)

  const compact = (value: number) => `${currencies[currency].symbol}${Math.round(value * currencies[currency].rate).toLocaleString()}`

  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${chart.width} ${chart.height}`} role="img" aria-label={`${timeframe} expense breakdown`}>
        {[0, .25, .5, .75, 1].map(tick => {
          const y = chart.top + plotHeight * tick
          const amount = max * (1 - tick)
          return <g key={tick}><line x1={chart.left} x2={chart.width - chart.right} y1={y} y2={y} stroke="#E4E4E7" strokeWidth="1" strokeDasharray={tick === 1 ? '0' : '3 5'} /><text x={chart.left - 14} y={y + 4} textAnchor="end" className="axis-label">{amount === 0 ? '0' : compact(amount)}</text></g>
        })}
        {entries.map((entry, index) => {
          const x = chart.left + index * step + (step - barWidth) / 2
          const barHeight = entry.value / max * plotHeight
          const y = chart.top + plotHeight - barHeight
          const isHovered = hovered === entry.category
          return (
            <g key={entry.category} className="bar-group" onMouseEnter={() => setHovered(entry.category)} onMouseLeave={() => setHovered(null)}>
              <rect x={x} y={y} width={barWidth} height={barHeight} rx="3" fill="#2563EB" fillOpacity={isHovered ? 1 : .92} />
              {isHovered && <g><rect x={x + barWidth / 2 - 52} y={Math.max(y - 48, 4)} width="104" height="34" rx="6" fill="#09090B" /><text x={x + barWidth / 2} y={Math.max(y - 27, 25)} textAnchor="middle" className="tooltip">{compact(entry.value)}</text></g>}
              <text x={x + barWidth / 2} y={chart.height - 18} textAnchor="middle" className="category-label">{entry.category}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function AppWireframe() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [startingBudget, setStartingBudget] = useState(7000)
  const [editingBudget, setEditingBudget] = useState(false)
  const [budgetDraft, setBudgetDraft] = useState('7000')
  const [timeframe, setTimeframe] = useState<'Daily' | 'Weekly' | 'Monthly'>('Monthly')
  const [expenseOpen, setExpenseOpen] = useState(false)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [category, setCategory] = useState<Category>('Food')
  const [breakdown, setBreakdown] = useState<Record<Category, number>>({ Housing: 1280, Food: 920, Transport: 480, Shopping: 760, Utilities: 340, Other: 390 })

  const spent = Object.values(breakdown).reduce((sum, value) => sum + value, 0)
  const remaining = startingBudget - spent
  const formatMoney = (value: number) => new Intl.NumberFormat(currencies[currency].locale, { style: 'currency', currency, maximumFractionDigits: 2 }).format(value * currencies[currency].rate)

  const saveBudget = () => {
    const next = Number(budgetDraft)
    if (Number.isFinite(next) && next >= 0) setStartingBudget(next)
    setEditingBudget(false)
  }

  const addExpense = (event: React.FormEvent) => {
    event.preventDefault()
    const value = Number(amount)
    if (!value || value <= 0) return
    setBreakdown(previous => ({ ...previous, [category]: previous[category] + value }))
    setAmount('')
    setNote('')
    setExpenseOpen(false)
  }

  const scaled: Record<'Daily' | 'Weekly' | 'Monthly', Record<Category, number>> = {
    Daily: { Housing: breakdown.Housing * .12, Food: breakdown.Food * .18, Transport: breakdown.Transport * .22, Shopping: breakdown.Shopping * .14, Utilities: breakdown.Utilities * .16, Other: breakdown.Other * .20 },
    Weekly: { Housing: breakdown.Housing * .32, Food: breakdown.Food * .52, Transport: breakdown.Transport * .64, Shopping: breakdown.Shopping * .48, Utilities: breakdown.Utilities * .58, Other: breakdown.Other * .55 },
    Monthly: breakdown,
  }

  return (
    <div className="wire-shell">
      <header className="wire-nav">
        <div className="wire-brand">FLEXA</div>
        <div className="wire-budget">
          <span>BUDGET:</span>
            $0
        </div>
        <div className="wire-controls">
          <label className="wire-currency">
            <span>{currencies[currency].code}</span>
            <select value={currency} onChange={event => setCurrency(event.target.value as CurrencyCode)} aria-label="Currency">
              {(Object.keys(currencies) as CurrencyCode[]).map(code => <option key={code} value={code}>{code} ({currencies[code].symbol})</option>)}
            </select>
            <ChevronDown size={14} strokeWidth={1.75} />
          </label>
          <button className="wire-avatar" id="pfp" aria-label="Open profile">AM</button>
        </div>
      </header>

      <main className="wire-main">
        <section className="wire-card">
          <div className="wire-card-header">
            <div><p className="wire-kicker">SPENDING OVERVIEW</p><h1>Expense Breakdown</h1></div>
            <div className="wire-card-actions">
              <div className="wire-toggle">{(['Daily', 'Weekly', 'Monthly'] as const).map(option => <button key={option} className={timeframe === option ? 'active' : ''} onClick={() => setTimeframe(option)}>{option}</button>)}</div>
              <button className="wire-add" onClick={() => setExpenseOpen(true)}><Plus size={16} strokeWidth={1.75} /> Log Expense</button>
            </div>
          </div>
          <BarChart values={scaled[timeframe]} currency={currency} timeframe={timeframe} />
          {expenseOpen && (
            <form className="expense-drawer" onSubmit={addExpense}>
              <div className="drawer-head"><span>New expense</span><button type="button" className="drawer-close" onClick={() => setExpenseOpen(false)} aria-label="Close"><X size={16} strokeWidth={1.75} /></button></div>
              <label><span>Amount</span><div className="amount-input"><b>{currencies[currency].symbol}</b><input autoFocus value={amount} onChange={event => setAmount(event.target.value)} inputMode="decimal" placeholder="0.00" /></div></label>
              <label><span>Category / Note</span><div className="category-note"><select value={category} onChange={event => setCategory(event.target.value as Category)}>{categories.map(item => <option key={item}>{item}</option>)}</select><input value={note} onChange={event => setNote(event.target.value)} placeholder="Optional note" /></div></label>
              <button className="drawer-submit" type="submit">Add expense</button>
            </form>
          )}
        </section>
      </main>
    </div>
  )
}
