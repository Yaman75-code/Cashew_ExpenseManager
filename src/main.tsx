import { FormEvent, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, CalendarDays, Check, ChevronRight, CircleDollarSign, Coffee, CreditCard, LayoutDashboard, Pencil, Plus, Search, Settings, ShoppingBag, Trash2, Utensils, X } from 'lucide-react'
import './styles.css'

type Category = 'Food' | 'Transport' | 'Shopping' | 'Bills' | 'Health' | 'Other'
type Expense = { id: string; amount: number; category: Category; date: string; note: string }
type Preferences = { currency: string; budget: number; theme: 'light' | 'dark' }
type View = 'overview' | 'transactions' | 'settings'

const categories: { name: Category; icon: typeof Coffee; color: string }[] = [
  { name: 'Food', icon: Utensils, color: '#ef8b64' },
  { name: 'Transport', icon: ArrowUpRight, color: '#6ea8a1' },
  { name: 'Shopping', icon: ShoppingBag, color: '#d3a84f' },
  { name: 'Bills', icon: CreditCard, color: '#7a83b8' },
  { name: 'Health', icon: CircleDollarSign, color: '#b97898' },
  { name: 'Other', icon: Coffee, color: '#9a9b8c' },
]
const today = new Date().toISOString().slice(0, 10)
const seedExpenses: Expense[] = [
  { id: '1', amount: 18.5, category: 'Food', date: today, note: 'Lunch with the team' },
  { id: '2', amount: 42, category: 'Shopping', date: today, note: 'New notebook and pens' },
  { id: '3', amount: 12.75, category: 'Transport', date: today, note: 'Metro top-up' },
]
const initialPreferences: Preferences = { currency: 'USD', budget: 600, theme: 'light' }

function load<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback)) as T } catch { return fallback }
}
function money(value: number, currency: string) { return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 2 }).format(value) }
function categoryMeta(category: Category) { return categories.find(item => item.name === category) ?? categories[5] }

function App() {
  const [view, setView] = useState<View>('overview')
  const [expenses, setExpenses] = useState<Expense[]>(() => load('cashew-expenses', seedExpenses))
  const [preferences, setPreferences] = useState<Preferences>(() => load('cashew-preferences', initialPreferences))
  const [editing, setEditing] = useState<Expense | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'All' | Category>('All')

  useEffect(() => { localStorage.setItem('cashew-expenses', JSON.stringify(expenses)) }, [expenses])
  useEffect(() => { localStorage.setItem('cashew-preferences', JSON.stringify(preferences)); document.body.dataset.theme = preferences.theme }, [preferences])
  useEffect(() => { if (toast) { const timer = window.setTimeout(() => setToast(null), 3200); return () => window.clearTimeout(timer) } }, [toast])

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const remaining = preferences.budget - total
  const progress = preferences.budget ? Math.min((total / preferences.budget) * 100, 100) : 0
  const filteredExpenses = useMemo(() => expenses.filter(expense => (filter === 'All' || expense.category === filter) && `${expense.category} ${expense.note}`.toLowerCase().includes(query.toLowerCase())), [expenses, filter, query])
  const categoriesSummary = categories.map(category => ({ ...category, total: expenses.filter(expense => expense.category === category.name).reduce((sum, expense) => sum + expense.amount, 0) })).filter(category => category.total > 0)

  function saveExpense(expense: Expense) {
    setExpenses(current => editing ? current.map(item => item.id === expense.id ? expense : item) : [expense, ...current])
    setShowForm(false); setEditing(null); setToast({ type: 'success', text: editing ? 'Expense updated.' : 'Expense added to your month.' })
  }
  function deleteExpense(id: string) { setExpenses(current => current.filter(expense => expense.id !== id)); setToast({ type: 'success', text: 'Expense deleted.' }) }
  function openAdd() { setEditing(null); setShowForm(true) }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">C</span><span>cashew</span></div>
      <div className="side-label">Your money, made clear</div>
      <nav aria-label="Primary navigation">
        <button className={view === 'overview' ? 'nav-item active' : 'nav-item'} onClick={() => setView('overview')}><LayoutDashboard size={18} /> Overview</button>
        <button className={view === 'transactions' ? 'nav-item active' : 'nav-item'} onClick={() => setView('transactions')}><CalendarDays size={18} /> Transactions</button>
        <button className={view === 'settings' ? 'nav-item active' : 'nav-item'} onClick={() => setView('settings')}><Settings size={18} /> Settings</button>
      </nav>
      <div className="sidebar-footer"><div className="leaf">✳</div><p>Small steps add up.</p><span>Track today, breathe easier tomorrow.</span></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div><p className="eyebrow">Monday, August 24, 2026</p><h1>{view === 'overview' ? 'Good morning, Alex' : view === 'transactions' ? 'Your transactions' : 'Make it yours'}</h1></div><button className="add-button" onClick={openAdd}><Plus size={19} /> Add expense</button></header>
      {view === 'overview' && <Overview total={total} remaining={remaining} progress={progress} budget={preferences.budget} currency={preferences.currency} expenses={expenses} categoriesSummary={categoriesSummary} onAdd={openAdd} onTransactions={() => setView('transactions')} onEdit={expense => { setEditing(expense); setShowForm(true) }} />}
      {view === 'transactions' && <Transactions expenses={filteredExpenses} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} currency={preferences.currency} onEdit={expense => { setEditing(expense); setShowForm(true) }} onDelete={deleteExpense} />}
      {view === 'settings' && <SettingsView preferences={preferences} setPreferences={setPreferences} setToast={setToast} expenses={expenses} />}
    </main>
    {showForm && <ExpenseForm initial={editing} onClose={() => { setShowForm(false); setEditing(null) }} onSave={saveExpense} />}
    {toast && <div className={`toast ${toast.type}`} role="status"><Check size={17} /> {toast.text}</div>}
  </div>
}

function Overview({ total, remaining, progress, budget, currency, expenses, categoriesSummary, onAdd, onTransactions, onEdit }: { total: number; remaining: number; progress: number; budget: number; currency: string; expenses: Expense[]; categoriesSummary: (typeof categories[number] & { total: number })[]; onAdd: () => void; onTransactions: () => void; onEdit: (expense: Expense) => void }) {
  return <section className="page-stack">
    <div className="hero-grid"><div className="balance-card"><div className="card-kicker"><span className="status-dot" /> August overview <ChevronRight size={15} /></div><div className="balance-number">{money(total, currency)}</div><p className="muted">spent this month</p><div className="budget-line"><span>Monthly budget</span><strong>{money(budget, currency)}</strong></div><div className="progress-track"><div style={{ width: `${progress}%` }} /></div><div className="budget-foot"><span>{remaining >= 0 ? `${money(remaining, currency)} left to spend` : `${money(Math.abs(remaining), currency)} over budget`}</span><span>{Math.round(progress)}%</span></div></div><div className="insight-card"><div className="insight-icon"><ArrowDownRight size={22} /></div><p className="card-kicker">A little insight</p><h2>{expenses.length ? 'You are building a helpful habit.' : 'Your first entry is waiting.'}</h2><p className="muted">{expenses.length ? 'Every expense you capture makes your monthly picture a little sharper.' : 'Add an expense to start seeing your spending story.'}</p><button className="text-button" onClick={onAdd}>Add your next expense <ChevronRight size={15} /></button></div></div>
    <div className="section-heading"><div><p className="eyebrow">At a glance</p><h2>Where your money went</h2></div><button className="ghost-button" onClick={onAdd}><Plus size={16} /> Quick add</button></div>
    <div className="category-grid">{categoriesSummary.length ? categoriesSummary.map(category => { const Icon = category.icon; return <div className="category-card" key={category.name}><div className="category-top"><span className="category-icon" style={{ background: `${category.color}22`, color: category.color }}><Icon size={18} /></span><span className="category-percent">{total ? Math.round(category.total / total * 100) : 0}%</span></div><strong>{money(category.total, currency)}</strong><span className="muted">{category.name}</span><div className="mini-bar"><i style={{ width: `${total ? category.total / total * 100 : 0}%`, background: category.color }} /></div></div> }) : <div className="empty-card">No categories yet. Your spending breakdown will appear here.</div>}</div>
    <div className="section-heading recent-heading"><div><p className="eyebrow">Latest activity</p><h2>Recent expenses</h2></div><button className="link-button" onClick={onTransactions}>See all <ChevronRight size={15} /></button></div>
    <div className="expense-list">{expenses.slice(0, 4).map(expense => <ExpenseRow expense={expense} currency={currency} onEdit={onEdit} key={expense.id} />)}</div>
  </section>
}

function ExpenseRow({ expense, currency, onEdit, onDelete }: { expense: Expense; currency: string; onEdit: (expense: Expense) => void; onDelete?: (id: string) => void }) { const meta = categoryMeta(expense.category); const Icon = meta.icon; return <div className="expense-row"><span className="row-icon" style={{ background: `${meta.color}22`, color: meta.color }}><Icon size={18} /></span><div className="expense-detail"><strong>{expense.note || expense.category}</strong><span>{expense.category} · {new Date(`${expense.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span></div><strong className="expense-amount">−{money(expense.amount, currency)}</strong><div className="row-actions"><button aria-label="Edit expense" onClick={() => onEdit(expense)}><Pencil size={15} /></button>{onDelete && <button aria-label="Delete expense" onClick={() => onDelete(expense.id)}><Trash2 size={15} /></button>}</div></div> }

function Transactions({ expenses, query, setQuery, filter, setFilter, currency, onEdit, onDelete }: { expenses: Expense[]; query: string; setQuery: (value: string) => void; filter: 'All' | Category; setFilter: (value: 'All' | Category) => void; currency: string; onEdit: (expense: Expense) => void; onDelete: (id: string) => void }) { return <section className="page-stack"><div className="toolbar"><label className="search-box"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search expenses..." /></label><select value={filter} onChange={event => setFilter(event.target.value as 'All' | Category)} aria-label="Filter by category"><option>All</option>{categories.map(category => <option key={category.name}>{category.name}</option>)}</select></div><div className="transaction-table">{expenses.length ? expenses.map(expense => <ExpenseRow key={expense.id} expense={expense} currency={currency} onEdit={onEdit} onDelete={onDelete} />) : <div className="empty-state"><Search size={28} /><h2>No expenses found</h2><p>Try another search or add a new expense.</p></div>}</div></section> }

function ExpenseForm({ initial, onClose, onSave }: { initial: Expense | null; onClose: () => void; onSave: (expense: Expense) => void }) { const [amount, setAmount] = useState(initial ? String(initial.amount) : ''); const [category, setCategory] = useState<Category>(initial?.category ?? 'Food'); const [date, setDate] = useState(initial?.date ?? today); const [note, setNote] = useState(initial?.note ?? ''); const [error, setError] = useState(''); function submit(event: FormEvent) { event.preventDefault(); const numeric = Number(amount); if (!amount || !Number.isFinite(numeric) || numeric <= 0) { setError('Enter an amount greater than zero.'); return } if (note.length > 80) { setError('Keep your note under 80 characters.'); return } onSave({ id: initial?.id ?? crypto.randomUUID(), amount: Math.round(numeric * 100) / 100, category, date, note: note.trim() }) } return <div className="modal-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="expense-title"><div className="modal-header"><div><p className="eyebrow">{initial ? 'Update entry' : 'New entry'}</p><h2 id="expense-title">{initial ? 'Edit expense' : 'Add an expense'}</h2></div><button className="close-button" onClick={onClose} aria-label="Close"><X size={20} /></button></div><form onSubmit={submit}><label>Amount<input autoFocus inputMode="decimal" value={amount} onChange={event => setAmount(event.target.value)} placeholder="0.00" /></label><div className="form-grid"><label>Category<select value={category} onChange={event => setCategory(event.target.value as Category)}>{categories.map(item => <option key={item.name}>{item.name}</option>)}</select></label><label>Date<input type="date" value={date} onChange={event => setDate(event.target.value)} /></label></div><label>Note <span className="optional">optional</span><input value={note} onChange={event => setNote(event.target.value)} maxLength={80} placeholder="What was this for?" /></label>{error && <p className="form-error">{error}</p>}<button className="submit-button" type="submit"><Check size={18} /> {initial ? 'Save changes' : 'Save expense'}</button></form></div></div> }

function SettingsView({ preferences, setPreferences, setToast, expenses }: { preferences: Preferences; setPreferences: (value: Preferences) => void; setToast: (value: { type: 'success' | 'error'; text: string }) => void; expenses: Expense[] }) { const [budget, setBudget] = useState(String(preferences.budget)); function saveSettings(event: FormEvent) { event.preventDefault(); const value = Number(budget); if (!Number.isFinite(value) || value < 0) { setToast({ type: 'error', text: 'Enter a valid budget amount.' }); return } setPreferences({ ...preferences, budget: value }); setToast({ type: 'success', text: 'Settings saved.' }) } function clearData() { if (window.confirm('Delete all saved expenses? This cannot be undone.')) { localStorage.removeItem('cashew-expenses'); window.location.reload() } } return <section className="settings-layout"><div className="settings-intro"><span className="big-mark">C</span><p className="eyebrow">Your preferences</p><h2>A calmer way to keep track.</h2><p className="muted">Your data stays in this browser. Nothing is sent anywhere.</p></div><form className="settings-form" onSubmit={saveSettings}><label>Currency<select value={preferences.currency} onChange={event => setPreferences({ ...preferences, currency: event.target.value })}><option>USD</option><option>EUR</option><option>GBP</option><option>INR</option></select></label><label>Monthly spending limit<input type="number" min="0" step="1" value={budget} onChange={event => setBudget(event.target.value)} /></label><label>Appearance<select value={preferences.theme} onChange={event => setPreferences({ ...preferences, theme: event.target.value as 'light' | 'dark' })}><option value="light">Light mode</option><option value="dark">Dark mode</option></select></label><button className="submit-button" type="submit"><Check size={18} /> Save settings</button><button className="danger-button" type="button" onClick={clearData}>Clear saved expenses <span>{expenses.length} entries</span></button></form></section> }

export default App

createRoot(document.getElementById('root')!).render(<App />)
