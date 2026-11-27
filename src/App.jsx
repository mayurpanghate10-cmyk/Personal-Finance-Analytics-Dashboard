

import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Target,
  ChartNoAxesCombined,
  Settings,
  Plus,
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
  Utensils,
  Car,
  ShoppingBag,
  House,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
  Menu,
  CalendarDays,
  Download,
  IndianRupee,
  PiggyBank,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";
function loadFromStorage(key, initialValue) {
  try {
    const savedData = localStorage.getItem(key);
    return savedData !== null ? JSON.parse(savedData) : initialValue;
  } catch (error) {
    console.error("Could not load saved data:", error);
    return initialValue;
  }
}

const initialTransactions = [
  { id: 1, title: "Monthly Salary", category: "Salary", type: "Income", amount: 65000, date: "2026-10-01", method: "Bank Transfer" },
  { id: 2, title: "Apartment Rent", category: "Housing", type: "Expense", amount: 12000, date: "2026-10-03", method: "UPI" },
  { id: 3, title: "Grocery Shopping", category: "Food", type: "Expense", amount: 2450, date: "2026-10-05", method: "UPI" },
  { id: 4, title: "Freelance Project", category: "Freelance", type: "Income", amount: 8500, date: "2026-10-08", method: "Bank Transfer" },
  { id: 5, title: "Online Shopping", category: "Shopping", type: "Expense", amount: 3200, date: "2026-10-10", method: "Credit Card" },
  { id: 6, title: "Electricity Bill", category: "Bills", type: "Expense", amount: 1450, date: "2026-10-12", method: "UPI" },
  { id: 7, title: "Fuel", category: "Transport", type: "Expense", amount: 1800, date: "2026-10-14", method: "UPI" },
  { id: 8, title: "Medical Checkup", category: "Healthcare", type: "Expense", amount: 1000, date: "2026-10-16", method: "Cash" },
  { id: 9, title: "Course Subscription", category: "Education", type: "Expense", amount: 999, date: "2026-10-18", method: "Credit Card" },
  { id: 10, title: "Dividends", category: "Investments", type: "Income", amount: 2200, date: "2026-10-20", method: "Bank Transfer" },
];

const initialBudgets = [
  { category: "Housing", limit: 15000, spent: 12000, color: "#6366f1" },
  { category: "Food", limit: 6000, spent: 2450, color: "#f59e0b" },
  { category: "Shopping", limit: 5000, spent: 3200, color: "#ec4899" },
  { category: "Transport", limit: 3000, spent: 1800, color: "#14b8a6" },
  { category: "Bills", limit: 2500, spent: 1450, color: "#8b5cf6" },
];

const initialGoals = [
  { id: 1, name: "Emergency Fund", target: 100000, saved: 65000, deadline: "2027-06-30" },
  { id: 2, name: "New Laptop", target: 80000, saved: 42000, deadline: "2027-03-31" },
  { id: 3, name: "Vacation", target: 50000, saved: 18000, deadline: "2027-08-31" },
];

const monthlyData = [
  { month: "May", income: 58000, expenses: 32000 },
  { month: "Jun", income: 62000, expenses: 35000 },
  { month: "Jul", income: 60000, expenses: 29000 },
  { month: "Aug", income: 68000, expenses: 39000 },
  { month: "Sep", income: 64000, expenses: 34000 },
  { month: "Oct", income: 75700, expenses: 22899 },
];

const categoryColors = {
  Housing: "#6366f1",
  Food: "#f59e0b",
  Shopping: "#ec4899",
  Transport: "#14b8a6",
  Bills: "#8b5cf6",
  Healthcare: "#ef4444",
  Education: "#0ea5e9",
  Entertainment: "#a855f7",
  Salary: "#10b981",
  Freelance: "#14b8a6",
  Investments: "#64748b",
  Other: "#94a3b8",
};

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Transactions", icon: ArrowLeftRight },
  { label: "Budgets", icon: Wallet },
  { label: "Savings Goals", icon: Target },
  { label: "Reports", icon: ChartNoAxesCombined },
  { label: "Settings", icon: Settings },
];

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const compactMoney = (amount) =>
  amount >= 100000
    ? `₹${(amount / 100000).toFixed(1)}L`
    : amount >= 1000
      ? `₹${(amount / 1000).toFixed(0)}k`
      : `₹${amount}`;

function Card({ children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </section>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function MetricCard({ title, value, change, positive, icon: Icon, iconColor }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {money(value)}
          </h3>
          <div className="mt-3 flex items-center gap-1 text-xs">
            {positive ? (
              <TrendingUp size={14} className="text-emerald-600" />
            ) : (
              <TrendingDown size={14} className="text-rose-600" />
            )}
            <span className={positive ? "font-semibold text-emerald-600" : "font-semibold text-rose-600"}>
              {change}
            </span>
            <span className="text-slate-400">vs last month</span>
          </div>
        </div>
        <div className={`rounded-xl p-3 ${iconColor}`}>
          <Icon size={22} />
        </div>
      </div>
    </Card>
  );
}

function TransactionModal({ transaction, onClose, onSave }) {
  const [form, setForm] = useState(
    transaction || {
      title: "",
      category: "Food",
      type: "Expense",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
      method: "UPI",
    }
  );

  const categories = form.type === "Income"
    ? ["Salary", "Freelance", "Investments", "Other"]
    : ["Food", "Housing", "Shopping", "Transport", "Bills", "Healthcare", "Education", "Entertainment", "Other"];

  function update(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0 || !form.date) return;

    onSave({
      ...form,
      id: transaction?.id ?? Date.now(),
      title: form.title.trim(),
      amount: Number(form.amount),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {transaction ? "Edit Transaction" : "Add Transaction"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Enter your transaction details.</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Transaction title</label>
            <input required value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Grocery shopping" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Type</label>
              <select value={form.type} onChange={(e) => {
                const type = e.target.value;
                setForm((previous) => ({
                  ...previous,
                  type,
                  category: type === "Income" ? "Salary" : "Food",
                }));
              }} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500">
                <option>Expense</option>
                <option>Income</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Amount (₹)</label>
              <input required min="1" type="number" step="0.01" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="0.00" className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-indigo-500" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Category</label>
              <select value={form.category} onChange={(e) => update("category", e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500">
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Payment method</label>
              <select value={form.method} onChange={(e) => update("method", e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500">
                {["UPI", "Cash", "Credit Card", "Debit Card", "Bank Transfer"].map((method) => <option key={method}>{method}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Date</label>
            <input required type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500" />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
              {transaction ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TransactionTable({ transactions, onEdit, onDelete, limit }) {
  const shown = limit ? transactions.slice(0, limit) : transactions;

  if (!shown.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <ArrowLeftRight size={30} className="mb-3 text-slate-300" />
        <p className="font-semibold text-slate-700">No transactions found</p>
        <p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left">
        <thead>
          <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
            <th className="pb-3 pr-4 font-semibold">Transaction</th>
            <th className="pb-3 pr-4 font-semibold">Category</th>
            <th className="pb-3 pr-4 font-semibold">Date</th>
            <th className="pb-3 pr-4 font-semibold">Amount</th>
            <th className="pb-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {shown.map((transaction) => (
            <tr key={transaction.id} className="group">
              <td className="py-4 pr-4">
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-2.5 ${transaction.type === "Income" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"}`}>
                    {transaction.type === "Income" ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{transaction.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{transaction.method}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 pr-4">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">{transaction.category}</span>
              </td>
              <td className="py-4 pr-4 text-sm text-slate-500">
                {new Date(`${transaction.date}T12:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
              </td>
              <td className={`py-4 pr-4 font-semibold ${transaction.type === "Income" ? "text-emerald-600" : "text-slate-800"}`}>
                {transaction.type === "Income" ? "+" : "-"}{money(transaction.amount)}
              </td>
              <td className="py-4">
                <div className="flex items-center gap-1">
                  <button onClick={() => onEdit(transaction)} className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600" title="Edit transaction" aria-label={`Edit ${transaction.title}`}>
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => onDelete(transaction.id)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" title="Delete transaction" aria-label={`Delete ${transaction.title}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DashboardPage({ transactions, budgets, goals, onAdd, onEdit, onDelete, onNavigate }) {
  const income = transactions.filter((t) => t.type === "Income").reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "Expense").reduce((sum, t) => sum + t.amount, 0);
  const savings = goals.reduce((sum, goal) => sum + goal.saved, 0);
  const balance = income - expenses;

  const pieData = useMemo(() => {
    const totals = {};
    transactions.filter((t) => t.type === "Expense").forEach((t) => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });
    return Object.entries(totals).map(([name, value]) => ({
      name,
      value,
      color: categoryColors[name] || categoryColors.Other,
    }));
  }, [transactions]);

  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Balance" value={balance} change="+8.2%" positive icon={Wallet} iconColor="bg-indigo-50 text-indigo-600" />
        <MetricCard title="Total Income" value={income} change="+12.5%" positive icon={ArrowDownRight} iconColor="bg-emerald-50 text-emerald-600" />
        <MetricCard title="Total Expenses" value={expenses} change="-4.3%" positive icon={ArrowUpRight} iconColor="bg-rose-50 text-rose-600" />
        <MetricCard title="Total Savings" value={savings} change="+6.8%" positive icon={PiggyBank} iconColor="bg-amber-50 text-amber-600" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <SectionHeading title="Income vs Expenses" subtitle="Your financial activity over the last 6 months" action={
            <span className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">Last 6 months</span>
          } />
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#f1f5f9" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis tickFormatter={compactMoney} tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} width={55} />
                <Tooltip formatter={(value) => money(value)} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
                <Legend />
                <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={2.5} fill="url(#incomeFill)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#6366f1" strokeWidth={2.5} fill="url(#expenseFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <SectionHeading title="Expense Breakdown" subtitle="Where your money goes" />
          {pieData.length ? (
            <>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={85} paddingAngle={4} stroke="none">
                      {pieData.map((item) => <Cell key={item.name} fill={item.color} />)}
                    </Pie>
                    <Tooltip formatter={(value) => money(value)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-3">
                {pieData.slice(0, 5).map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </span>
                    <span className="font-semibold text-slate-800">{money(item.value)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="py-10 text-center text-sm text-slate-400">Add an expense to see your breakdown.</p>
          )}
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <SectionHeading title="Recent Transactions" subtitle="Your latest financial activity" action={
            <button onClick={() => onNavigate("Transactions")} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">View all</button>
          } />
          <TransactionTable transactions={recent} onEdit={onEdit} onDelete={onDelete} limit={5} />
        </Card>

        <Card>
          <SectionHeading title="Monthly Budgets" subtitle="Track your spending limits" action={
            <button onClick={() => onNavigate("Budgets")} className="text-sm font-semibold text-indigo-600">View all</button>
          } />
          <div className="space-y-5">
            {budgets.slice(0, 4).map((budget) => {
              const percent = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;
              return (
                <div key={budget.category}>
                  <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-700">{budget.category}</span>
                    <span className="text-xs text-slate-500">{money(budget.spent)} / {money(budget.limit)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: percent >= 100 ? "#ef4444" : budget.color }} />
                  </div>
                  {percent >= 100 && <p className="mt-1 text-xs text-rose-600">Budget exceeded</p>}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {goals.map((goal) => {
          const percent = goal.target > 0 ? Math.min((goal.saved / goal.target) * 100, 100) : 0;
          return (
            <Card key={goal.id}>
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Target size={20} /></div>
                <span className="text-sm font-semibold text-indigo-600">{percent.toFixed(0)}%</span>
              </div>
              <h3 className="mt-4 font-bold text-slate-800">{goal.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{money(goal.saved)} saved of {money(goal.target)}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-indigo-500" style={{ width: `${percent}%` }} />
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
        <div>
          <p className="text-sm text-indigo-100">Ready to update your finances?</p>
          <h3 className="mt-1 text-xl font-bold">Every transaction tells a story.</h3>
        </div>
        <button onClick={onAdd} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">
          <Plus size={18} /> Add Transaction
        </button>
      </div>
    </>
  );
}

function TransactionsPage({ transactions, onAdd, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const categories = [...new Set(transactions.map((t) => t.category))];

  const filtered = transactions
    .filter((t) => `${t.title} ${t.category} ${t.method}`.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => typeFilter === "All" || t.type === typeFilter)
    .filter((t) => categoryFilter === "All" || t.category === categoryFilter)
    .sort((a, b) => sortOrder === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));

  return (
    <Card>
      <SectionHeading title="All Transactions" subtitle={`${filtered.length} transaction(s) found`} action={
        <button onClick={onAdd} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
          <Plus size={17} /> Add Transaction
        </button>
      } />
      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <Search size={17} className="absolute left-3 top-3.5 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search transactions..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500" />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500">
          <option>All</option><option>Income</option><option>Expense</option>
        </select>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500">
          <option>All</option>{categories.map((category) => <option key={category}>{category}</option>)}
        </select>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500">
          <option value="newest">Newest first</option><option value="oldest">Oldest first</option>
        </select>
      </div>
      <TransactionTable transactions={filtered} onEdit={onEdit} onDelete={onDelete} />
    </Card>
  );
}

function BudgetsPage({ budgets, setBudgets }) {
  function updateLimit(category, value) {
    setBudgets((items) => items.map((item) => item.category === category ? { ...item, limit: Math.max(0, Number(value) || 0) } : item));
  }

  const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard title="Total Budget" value={totalLimit} change="Monthly plan" positive icon={Wallet} iconColor="bg-indigo-50 text-indigo-600" />
        <MetricCard title="Total Spent" value={totalSpent} change="Recorded spending" positive={totalSpent <= totalLimit} icon={ArrowUpRight} iconColor="bg-amber-50 text-amber-600" />
        <MetricCard title="Remaining" value={Math.max(totalLimit - totalSpent, 0)} change={totalSpent > totalLimit ? "Over budget" : "Available"} positive={totalSpent <= totalLimit} icon={PiggyBank} iconColor="bg-emerald-50 text-emerald-600" />
      </div>
      <Card>
        <SectionHeading title="Category Budgets" subtitle="Edit your monthly spending limits" />
        <div className="space-y-6">
          {budgets.map((budget) => {
            const percent = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : budget.spent > 0 ? 100 : 0;
            return (
              <div key={budget.category} className="rounded-xl border border-slate-100 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: budget.color }} />
                    <h3 className="font-semibold text-slate-800">{budget.category}</h3>
                  </div>
                  <div className="text-right text-sm">
                    <span className="font-semibold text-slate-800">{money(budget.spent)}</span>
                    <span className="text-slate-400"> spent</span>
                  </div>
                </div>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full" style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: percent >= 100 ? "#ef4444" : budget.color }} />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <span className={percent >= 100 ? "font-medium text-rose-600" : "text-slate-500"}>
                    {percent >= 100 ? "Limit reached or exceeded" : `${money(Math.max(budget.limit - budget.spent, 0))} remaining`}
                  </span>
                  <label className="flex items-center gap-2 text-slate-500">
                    Monthly limit ₹
                    <input type="number" min="0" value={budget.limit} onChange={(e) => updateLimit(budget.category, e.target.value)} className="w-28 rounded-lg border border-slate-200 px-2 py-1.5 text-right font-semibold text-slate-800 outline-none focus:border-indigo-500" />
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function GoalsPage({ goals, setGoals }) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [saved, setSaved] = useState("");
  const [deadline, setDeadline] = useState("");

  function addGoal(event) {
    event.preventDefault();
    if (!name.trim() || Number(target) <= 0 || Number(saved) < 0) return;
    setGoals((items) => [...items, { id: Date.now(), name: name.trim(), target: Number(target), saved: Number(saved || 0), deadline }]);
    setName("");
    setTarget("");
    setSaved("");
    setDeadline("");
    setShowForm(false);
  }

  function addMoney(goal) {
    const amount = window.prompt(`How much would you like to add to ${goal.name}? (₹)`);
    if (amount === null) return;
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) {
      window.alert("Enter a valid amount greater than zero.");
      return;
    }
    setGoals((items) => items.map((g) => g.id === goal.id ? { ...g, saved: g.saved + value } : g));
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-lg font-bold text-slate-900">Your Savings Goals</h2><p className="mt-1 text-sm text-slate-500">Small steps add up to big achievements.</p></div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"><Plus size={17} /> Create Goal</button>
      </div>

      {showForm && (
        <Card>
          <form onSubmit={addGoal} className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Goal name" className="rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-indigo-500" />
            <input required min="1" type="number" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target amount ₹" className="rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-indigo-500" />
            <input min="0" type="number" value={saved} onChange={(e) => setSaved(e.target.value)} placeholder="Already saved ₹" className="rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-indigo-500" />
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-indigo-500" />
            <button type="submit" className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 sm:col-span-2 xl:col-span-4">Save Goal</button>
          </form>
        </Card>
      )}

      {goals.length === 0 ? (
        <Card><p className="py-8 text-center text-slate-500">No savings goals yet. Create your first goal above.</p></Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {goals.map((goal) => {
            const percent = goal.target > 0 ? Math.min((goal.saved / goal.target) * 100, 100) : 0;
            return (
              <Card key={goal.id}>
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Target size={23} /></div>
                  <button onClick={() => setGoals((items) => items.filter((g) => g.id !== goal.id))} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label={`Delete ${goal.name}`}><Trash2 size={17} /></button>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-800">{goal.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{goal.deadline ? `Target date: ${goal.deadline}` : "No target date set"}</p>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div><p className="text-xs text-slate-400">Amount saved</p><p className="mt-1 text-xl font-bold text-slate-900">{money(goal.saved)}</p></div>
                  <span className="text-sm font-semibold text-indigo-600">{percent.toFixed(0)}%</span>
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${percent}%` }} /></div>
                <p className="mt-3 text-sm text-slate-500">{money(Math.max(goal.target - goal.saved, 0))} left to reach your goal</p>
                <button onClick={() => addMoney(goal)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-100 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"><Plus size={16} /> Add Savings</button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ReportsPage({ transactions }) {
  const income = transactions.filter((t) => t.type === "Income").reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "Expense").reduce((sum, t) => sum + t.amount, 0);
  const savingsRate = income > 0 ? Math.max(0, ((income - expenses) / income) * 100) : 0;

  const categoryData = Object.entries(
    transactions.filter((t) => t.type === "Expense").reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount }));

  function exportCSV() {
    const headers = ["Title", "Type", "Category", "Amount", "Date", "Payment Method"];
    const rows = transactions.map((t) => [t.title, t.type, t.category, t.amount, t.date, t.method]);
    const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "personal-finance-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-lg font-bold text-slate-900">Financial Reports</h2><p className="mt-1 text-sm text-slate-500">Understand your money through your transaction data.</p></div>
        <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"><Download size={17} /> Export CSV</button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard title="Total Income" value={income} change="All sample records" positive icon={ArrowDownRight} iconColor="bg-emerald-50 text-emerald-600" />
        <MetricCard title="Total Expenses" value={expenses} change="All sample records" positive={expenses <= income} icon={ArrowUpRight} iconColor="bg-rose-50 text-rose-600" />
        <MetricCard title="Savings Rate" value={income > 0 ? (income - expenses) : 0} change={`${savingsRate.toFixed(1)}% savings rate`} positive={savingsRate >= 0} icon={PiggyBank} iconColor="bg-indigo-50 text-indigo-600" />
      </div>
      <Card>
        <SectionHeading title="Monthly Comparison" subtitle="Illustrative monthly history" />
        <div className="h-[330px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} barGap={8}>
              <CartesianGrid stroke="#f1f5f9" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickFormatter={compactMoney} tickLine={false} axisLine={false} width={55} />
              <Tooltip formatter={(value) => money(value)} />
              <Legend />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[5, 5, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#6366f1" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <SectionHeading title="Expenses by Category" subtitle="Based on your current transactions" />
        {categoryData.length ? (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ left: 15, right: 25 }}>
                <CartesianGrid stroke="#f1f5f9" strokeDasharray="4 4" horizontal={false} />
                <XAxis type="number" tickFormatter={compactMoney} />
                <YAxis type="category" dataKey="category" width={100} />
                <Tooltip formatter={(value) => money(value)} />
                <Bar dataKey="amount" name="Expenses" fill="#6366f1" radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : <p className="py-10 text-center text-sm text-slate-400">No expense data available.</p>}
      </Card>
    </div>
  );
}

function SettingsPage() {
  const [currency, setCurrency] = useState("INR");
  const [notifications, setNotifications] = useState(true);
  const [tips, setTips] = useState(true);

  return (
    <Card className="max-w-3xl">
      <SectionHeading title="Settings" subtitle="Customize your dashboard preferences" />
      <div className="divide-y divide-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div><p className="font-semibold text-slate-800">Display currency</p><p className="mt-1 text-sm text-slate-500">Choose your preferred currency display.</p></div>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
            <option value="INR">INR — Indian Rupee</option><option value="USD">USD — US Dollar</option><option value="EUR">EUR — Euro</option>
          </select>
        </div>
        <div className="flex items-center justify-between gap-4 py-5">
          <div><p className="font-semibold text-slate-800">Budget notifications</p><p className="mt-1 text-sm text-slate-500">Show a notification when a budget is exceeded.</p></div>
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="h-5 w-5 accent-indigo-600" />
        </div>
        <div className="flex items-center justify-between gap-4 py-5">
          <div><p className="font-semibold text-slate-800">Financial tips</p><p className="mt-1 text-sm text-slate-500">Show helpful reminders on your dashboard.</p></div>
          <input type="checkbox" checked={tips} onChange={(e) => setTips(e.target.checked)} className="h-5 w-5 accent-indigo-600" />
        </div>
        <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          <p className="font-semibold">Demo mode</p>
          <p className="mt-1">This version uses sample data in browser memory. No bank accounts are connected, and changes are not saved permanently.</p>
        </div>
        <button onClick={() => window.alert(`Preferences selected: currency ${currency}, budget notifications ${notifications ? "on" : "off"}, financial tips ${tips ? "on" : "off"}.`)} className="mt-5 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">Save Preferences</button>
      </div>
    </Card>
  );
}

export default function App() {
  
const [activePage, setActivePage] = useState("Dashboard");

const [transactions, setTransactions] = useState(() =>
  loadFromStorage("finora-transactions", initialTransactions)
);

const [budgets, setBudgets] = useState(() =>
  loadFromStorage("finora-budgets", initialBudgets)
);

const [goals, setGoals] = useState(() =>
  loadFromStorage("finora-goals", initialGoals)
);


useEffect(() => {
  localStorage.setItem("finora-transactions", JSON.stringify(transactions));
}, [transactions]);

useEffect(() => {
  localStorage.setItem("finora-budgets", JSON.stringify(budgets));
}, [budgets]);

useEffect(() => {
  localStorage.setItem("finora-goals", JSON.stringify(goals));
}, [goals]);

 
  const [modalTransaction, setModalTransaction] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);

  const income = transactions.filter((t) => t.type === "Income").reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "Expense").reduce((sum, t) => sum + t.amount, 0);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  }

  function openAdd() {
    setModalTransaction(null);
    setModalOpen(true);
  }

  function openEdit(transaction) {
    setModalTransaction(transaction);
    setModalOpen(true);
  }

  function saveTransaction(transaction) {
    if (modalTransaction) {
      setTransactions((items) => items.map((item) => item.id === transaction.id ? transaction : item));
      notify("Transaction updated successfully.");
    } else {
      setTransactions((items) => [transaction, ...items]);
      notify("Transaction added successfully.");
    }
    setModalOpen(false);
    setModalTransaction(null);
  }

  function deleteTransaction(id) {
    const transaction = transactions.find((item) => item.id === id);
    if (!transaction) return;
    if (!window.confirm(`Delete "${transaction.title}"? This cannot be undone.`)) return;
    setTransactions((items) => items.filter((item) => item.id !== id));
    notify("Transaction deleted.");
  }

  function navigate(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  function showLoadingDemo() {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      notify("Dashboard data refreshed.");
    }, 600);
  }

  const pageDescriptions = {
    Dashboard: "Here's what's happening with your money today.",
    Transactions: "Track and manage every rupee.",
    Budgets: "Plan spending and keep your finances on track.",
    "Savings Goals": "Build towards the things that matter to you.",
    Reports: "Explore your financial trends and spending habits.",
    Settings: "Manage your dashboard preferences.",
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {sidebarOpen && <button aria-label="Close navigation" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" />}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#10172a] text-white transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-500 p-2.5"><IndianRupee size={22} /></div>
            <div><p className="text-base font-bold tracking-tight">Finora</p><p className="text-[11px] text-slate-400">Personal Finance</p></div>
          </div>
          <button className="rounded-lg p-1 text-slate-400 hover:bg-white/10 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Workspace</p>
          <nav className="space-y-1">
            {navItems.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => navigate(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${activePage === label ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/30" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
                <Icon size={19} />
                <span>{label}</span>
                {label === "Transactions" && <span className={`ml-auto rounded-md px-2 py-0.5 text-xs ${activePage === label ? "bg-white/20 text-white" : "bg-white/10 text-slate-400"}`}>{transactions.length}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-3 flex items-center gap-2 text-indigo-300"><Target size={18} /><span className="text-sm font-semibold text-white">Savings goal</span></div>
            <p className="text-xs leading-5 text-slate-400">Keep tracking your spending to reach your next financial milestone.</p>
            <button onClick={() => navigate("Savings Goals")} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-2.5 text-xs font-semibold text-white hover:bg-white/15">View goals <ArrowUpRight size={14} /></button>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-white/10 px-2 pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold">ME</div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Demo User</p><p className="text-xs text-slate-500">Personal account</p></div>
            <MoreHorizontal size={20} className="text-slate-500" />
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex min-h-20 items-center justify-between gap-4 px-4 sm:px-6 xl:px-9">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
              <div>
                <h1 className="text-lg font-bold text-slate-900 sm:text-xl">{activePage}</h1>
                <p className="hidden text-xs text-slate-500 sm:mt-1 sm:block">{pageDescriptions[activePage]}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-500 md:flex"><CalendarDays size={16} /><span>October 2026</span></div>
              <button onClick={showLoadingDemo} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50" aria-label="Refresh dashboard" title="Refresh demo dashboard"><TrendingUp size={18} /></button>
              <button onClick={() => notify("You're all caught up!")} className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50" aria-label="Notifications"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" /></button>
              <button onClick={openAdd} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 sm:px-4"><Plus size={17} /><span className="hidden sm:inline">Add Transaction</span><span className="sm:hidden">Add</span></button>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 xl:p-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Welcome back! Here's your financial overview.</p>
              <p className="mt-1 text-xs text-slate-400">Sample data · October 2026</p>
            </div>
            <button onClick={showLoadingDemo} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"><ChartNoAxesCombined size={16} /> Refresh data</button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((n) => <div key={n} className="h-36 animate-pulse rounded-2xl bg-slate-200" />)}
              <div className="col-span-full py-10 text-center text-sm text-slate-500">Refreshing demo dashboard...</div>
            </div>
          ) : activePage === "Dashboard" ? (
            <DashboardPage transactions={transactions} budgets={budgets} goals={goals} onAdd={openAdd} onEdit={openEdit} onDelete={deleteTransaction} onNavigate={navigate} />
          ) : activePage === "Transactions" ? (
            <TransactionsPage transactions={transactions} onAdd={openAdd} onEdit={openEdit} onDelete={deleteTransaction} />
          ) : activePage === "Budgets" ? (
            <BudgetsPage budgets={budgets} setBudgets={setBudgets} />
          ) : activePage === "Savings Goals" ? (
            <GoalsPage goals={goals} setGoals={setGoals} />
          ) : activePage === "Reports" ? (
            <ReportsPage transactions={transactions} />
          ) : (
            <SettingsPage />
          )}

          <footer className="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400">
            <p>© 2026 Finora Personal Finance Dashboard</p>
            <p>Demo mode · Your data stays in this browser session</p>
          </footer>
        </div>
      </main>

      {modalOpen && <TransactionModal transaction={modalTransaction} onClose={() => setModalOpen(false)} onSave={saveTransaction} />}

      {toast && (
        <div role="status" className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={19} className="shrink-0 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
