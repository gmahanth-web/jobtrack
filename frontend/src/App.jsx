import React, { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
  Link
} from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Bell,
  Search,
  Settings,
  Sparkles,
  Plus,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  Building2,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Palette,
  Moon,
  Sun,
  CheckCircle2,
  TrendingUp,
  Target,
  Award,
  Menu,
  ChevronDown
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
  Bar
} from "recharts";

import "./App.css";
import Sidebar from "./components/Sidebar";
import Notifications from "./pages/Notifications";
import SettingsPage from "./pages/Settings";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/job-applications`;

const themes = [
  { id: "violet", name: "Midnight Violet", color: "#a36bff" },
  { id: "blue", name: "Ocean Blue", color: "#399cf0" },
  { id: "emerald", name: "Emerald", color: "#37c995" },
  { id: "rose", name: "Rose", color: "#ed6ba9" }
];

const statusOptions = [
  "applied",
  "interviewing",
  "offer",
  "rejected",
  "hired"
];

const emptyForm = {
  company: "",
  role: "",
  status: "applied",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
  jobUrl: ""
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function shortMonth(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    month: "short"
  });
}

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
}

function addJobTrackNotification(title, message) {
  try {
    const existing = JSON.parse(localStorage.getItem("jobtrack-notifications") || "[]");
    const notification = {
      id: Date.now() + Math.random(),
      title,
      message,
      date: new Date().toLocaleString("en-IN"),
      read: false
    };
    localStorage.setItem(
      "jobtrack-notifications",
      JSON.stringify([notification, ...existing].slice(0, 100))
    );
  } catch (error) {
    console.error("Could not save notification:", error);
  }
}
function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("jobtrack-theme") || "violet"
  );

  const [mode, setMode] = useState(
    () => localStorage.getItem("jobtrack-mode") || "dark"
  );

  useEffect(() => {
    localStorage.setItem("jobtrack-theme", theme);
    localStorage.setItem("jobtrack-mode", mode);
  }, [theme, mode]);

  return (
    <div className="app-root" data-theme={theme} data-mode={mode}>
      <BrowserRouter>
        <AppShell
          theme={theme}
          setTheme={setTheme}
          mode={mode}
          setMode={setMode}
        />
      </BrowserRouter>
    </div>
  );
}

function AppShell({ theme, setTheme, mode, setMode }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const location = useLocation();

  const fetchJobs = async () => {
    try {
      setError("");
      const result = await apiRequest(API);
      setJobs(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const pageInfo = {
    "/": ["Dashboard Overview", "Welcome back! Here's your career progress."],
    "/applications": ["My Applications", "Manage every opportunity in one place."],
    "/analytics": ["Analytics Overview", "Explore your job search performance."],
    "/notifications": ["Notifications", "Stay updated on your application activity."],
    "/settings": ["Settings", "Personalise your JobTrack workspace."]
  };

  const currentInfo = pageInfo[location.pathname] || pageInfo["/"];

  return (
    <div className="app-layout">
      <Sidebar mobileMenu={mobileMenu} closeMenu={() => setMobileMenu(false)} />

      {mobileMenu && (
        <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>

          <div className="top-search">
            <Search size={17} />
            <input
              placeholder="Search applications or companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="topbar-right">
            <Link className="notification-btn" title="Notifications" to="/notifications">
              <Bell size={18} />
              <span className="notification-dot" />
            </Link>

            <div className="top-profile">
              <div className="top-avatar">J</div>
              <div>
                <strong>Job Seeker</strong>
                <small>Candidate</small>
              </div>
            </div>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <h1>{currentInfo[0]}</h1>
            <p>{currentInfo[1]}</p>
          </div>
          <span className="heading-date">
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            })}
          </span>
        </section>

        {error && (
          <div className="error-message">
            <span>{error}</span>
            <button onClick={fetchJobs}>Retry</button>
          </div>
        )}

        <Routes>
          <Route
            path="/"
            element={<Dashboard jobs={jobs} loading={loading} />}
          />
          <Route
            path="/applications"
            element={
              <Applications
                jobs={jobs}
                setJobs={setJobs}
                loading={loading}
                search={search}
                refresh={fetchJobs}
              />
            }
          />
          <Route
            path="/analytics"
            element={<Analytics jobs={jobs} loading={loading} />}
          />
          <Route path="/notifications" element={<Notifications />} />
<Route path="/settings" element={<SettingsPage theme={theme} setTheme={setTheme} mode={mode} setMode={setMode} />} />
<Route path="*" element={<Dashboard jobs={jobs} loading={loading} />} />
        </Routes>

        <SettingsPanel
          theme={theme}
          setTheme={setTheme}
          mode={mode}
          setMode={setMode}
        />
      </main>
    </div>
  );
}

function SettingsPanel({ theme, setTheme, mode, setMode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="settings-area">
      <button className="settings-toggle" onClick={() => setOpen(!open)}>
        <Palette size={16} />
        Appearance
        <ChevronDown size={15} className={open ? "rotate" : ""} />
      </button>

      {open && (
        <div className="settings-popover">
          <div className="settings-title">Personalise JobTrack</div>
          <p>Choose your colour theme</p>

          <div className="theme-options">
            {themes.map((item) => (
              <button
                key={item.id}
                className={`theme-option ${theme === item.id ? "selected" : ""}`}
                onClick={() => setTheme(item.id)}
              >
                <span className="theme-swatch" style={{ background: item.color }} />
                {item.name}
                {theme === item.id && <CheckCircle2 size={15} />}
              </button>
            ))}
          </div>

          <div className="settings-divider" />
          <p>Appearance mode</p>

          <div className="mode-options">
            <button
              className={mode === "dark" ? "mode-active" : ""}
              onClick={() => setMode("dark")}
            >
              <Moon size={16} /> Dark
            </button>
            <button
              className={mode === "light" ? "mode-active" : ""}
              onClick={() => setMode("light")}
            >
              <Sun size={16} /> Light
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={19} />
      </div>
      <p>{label}</p>
      <h3>{value}</h3>
      <small>{note}</small>
    </div>
  );
}

function getStats(jobs) {
  return {
    total: jobs.length,
    applied: jobs.filter(j => j.status === "applied").length,
    interviewing: jobs.filter(j => j.status === "interviewing").length,
    offers: jobs.filter(j => j.status === "offer" || j.status === "hired").length,
    rejected: jobs.filter(j => j.status === "rejected").length,
    hired: jobs.filter(j => j.status === "hired").length
  };
}

function Dashboard({ jobs, loading }) {
  const stats = getStats(jobs);

  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    .slice(0, 5);

  const chartData = useMemo(() => {
    const result = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      const month = date.getMonth();
      const year = date.getFullYear();

      const count = jobs.filter(j => {
        const d = new Date(j.appliedDate);
        return d.getMonth() === month && d.getFullYear() === year;
      }).length;

      result.push({
        month: date.toLocaleDateString("en-IN", { month: "short" }),
        applications: count
      });
    }
    return result;
  }, [jobs]);

  if (loading) return <Loading />;

  return (
    <div className="page-content">
      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-tag">YOUR CAREER JOURNEY</span>
          <h2>Make your next move<br />your best move.</h2>
          <p>Track opportunities, stay organised and move closer to your dream role.</p>
          <Link to="/applications" className="hero-button">
            Explore applications <ArrowRight size={15} />
          </Link>
        </div>
        <div className="hero-decoration"><BriefcaseBusiness /></div>
      </section>

      <div className="section-title">
        <h2>Performance overview</h2>
        <p>Your job search at a glance</p>
      </div>

      <div className="stats-grid">
        <StatCard icon={BriefcaseBusiness} label="Total applications" value={stats.total} note="All recorded applications" color="purple" />
        <StatCard icon={Clock3} label="In progress" value={stats.applied} note="Applications submitted" color="blue" />
        <StatCard icon={CalendarDays} label="Interviews" value={stats.interviewing} note="Interview stage" color="orange" />
        <StatCard icon={Award} label="Offers & hired" value={stats.offers} note="Positive outcomes" color="green" />
      </div>

      <div className="dashboard-grid">
        <section className="content-card">
          <div className="card-heading">
            <div>
              <h2>Application activity</h2>
              <p>Your applications over the last six months</p>
            </div>
            <span className="chart-pill"><TrendingUp size={14} /> Activity</span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="applicationGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted)" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} stroke="var(--muted)" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "var(--tooltip-bg)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)" }} />
                <Area type="monotone" dataKey="applications" stroke="var(--accent)" strokeWidth={3} fill="url(#applicationGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="content-card">
          <div className="card-heading">
            <div>
              <h2>Application status</h2>
              <p>Current distribution</p>
            </div>
            <Target size={18} className="accent-text" />
          </div>

          <div className="status-summary">
            {statusOptions.map((status) => {
              const count = jobs.filter(j => j.status === status).length;
              const percentage = jobs.length ? Math.round(count / jobs.length * 100) : 0;
              return (
                <div className="status-row" key={status}>
                  <div className="status-row-top">
                    <span className={`status-dot ${status}`} />
                    <span>{statusLabel(status)}</span>
                    <strong>{count}</strong>
                  </div>
                  <div className="progress-track">
                    <div className={`progress-fill ${status}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="content-card recent-card">
        <div className="card-heading">
          <div>
            <h2>Recent applications</h2>
            <p>Your latest career opportunities</p>
          </div>
          <Link to="/applications" className="text-link">View all <ArrowUpRight size={14} /></Link>
        </div>

        {recentJobs.length === 0 ? (
          <EmptyState title="Your journey starts here" text="Add your first job application to see it here." />
        ) : (
          <JobTable jobs={recentJobs} compact />
        )}
      </section>
    </div>
  );
}

function Applications({ jobs, setJobs, loading, search, refresh }) {
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [localError, setLocalError] = useState("");

  const filtered = jobs.filter(job => {
    const text = `${job.company} ${job.position || job.title}`.toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesStatus = filter === "all" || job.status === filter;
    return matchesSearch && matchesStatus;
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setLocalError("");
    setShowForm(true);
  };

  const openEdit = (job) => {
    setEditingId(job._id);
    setForm({
      company: job.company || "",
      role: job.position || job.title || "",
      status: job.status || "applied",
      date: job.appliedDate ? new Date(job.appliedDate).toISOString().slice(0, 10) : "",
      notes: job.notes || "",
      jobUrl: job.jobUrl || ""
    });
    setLocalError("");
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLocalError("");
    setMessage("");

    if (!form.company.trim() || !form.role.trim() || !form.date) {
      setLocalError("Please complete all required fields.");
      return;
    }

    const payload = {
      company: form.company.trim(),
      title: form.role.trim(),
      position: form.role.trim(),
      status: form.status,
      appliedDate: form.date,
      notes: form.notes.trim(),
      jobUrl: form.jobUrl.trim()
    };

    setSaving(true);

    try {
      const result = await apiRequest(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(payload)
        }
      );

      if (editingId) {
        setJobs(prev => prev.map(j => j._id === editingId ? result.data : j));
      } else {
        setJobs(prev => [result.data, ...prev]);
      }

      addJobTrackNotification(
        editingId ? "Application updated" : "Application added",
        `${payload.position} at ${payload.company} was ${editingId ? "updated" : "added"}.`
      );
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      setMessage(editingId ? "Application updated successfully." : "Application added successfully.");
    } catch (err) {
      setLocalError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;

    try {
      await apiRequest(`${API}/${id}`, { method: "DELETE" });
      const deletedJob = jobs.find(j => j._id === id);
      addJobTrackNotification("Application deleted", `${deletedJob?.position || deletedJob?.title || "Job"} at ${deletedJob?.company || "company"} was deleted.`);
      setJobs(prev => prev.filter(j => j._id !== id));
      setMessage("Application deleted successfully.");
    } catch (err) {
      setLocalError(err.message);
    }
  };

  return (
    <div className="page-content">
      <div className="page-toolbar">
        <div>
          <h2>All applications</h2>
          <p>Keep every opportunity organised in one place.</p>
        </div>
        <button className="primary-btn" onClick={openAdd}>
          <Plus size={17} /> Add application
        </button>
      </div>

      {message && <div className="success-message">{message}</div>}
      {localError && <div className="error-message">{localError}</div>}

      {showForm && (
        <form className="application-form" onSubmit={handleSave}>
          <div className="form-heading">
            <div>
              <h3>{editingId ? "Edit application" : "New application"}</h3>
              <p>Enter your job application details.</p>
            </div>
            <button type="button" className="icon-button" onClick={() => setShowForm(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="form-grid">
            <label>
              Company name *
              <input
                value={form.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Microsoft"
                required
              />
            </label>

            <label>
              Job position *
              <input
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Software Engineer"
                required
              />
            </label>

            <label>
              Application status *
              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                {statusOptions.map(s => <option key={s} value={s}>{statusLabel(s)}</option>)}
              </select>
            </label>

            <label>
              Date applied *
              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
              />
            </label>

            <label>
              Job URL
              <input
                type="url"
                value={form.jobUrl}
                onChange={e => setForm({ ...form, jobUrl: e.target.value })}
                placeholder="https://..."
              />
            </label>

            <label>
              Notes
              <input
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                placeholder="Add a short note..."
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="primary-btn" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update application" : "Save application"}
            </button>
          </div>
        </form>
      )}

      <div className="content-card">
        <div className="filter-toolbar">
          <div className="search-field">
            <Search size={16} />
            <input placeholder="Search company or position..." value={search} readOnly />
          </div>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All statuses</option>
            {statusOptions.map(s => <option key={s} value={s}>{statusLabel(s)}</option>)}
          </select>
        </div>

        {loading ? <Loading /> : filtered.length === 0 ? (
          <EmptyState title="No applications found" text="Try changing your filters or add a new application." />
        ) : (
          <JobTable jobs={filtered} onEdit={openEdit} onDelete={deleteJob} />
        )}
      </div>
    </div>
  );
}

function Analytics({ jobs, loading }) {
  if (loading) return <Loading />;

  const stats = getStats(jobs);

  const statusData = statusOptions
    .map(status => ({
      name: statusLabel(status),
      value: jobs.filter(j => j.status === status).length,
      status
    }))
    .filter(item => item.value > 0);

  const colors = {
    applied: "#5a9cf0",
    interviewing: "#a36bff",
    offer: "#39c995",
    rejected: "#ed6b80",
    hired: "#e8b65c"
  };

  const monthly = useMemo(() => {
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      const month = date.getMonth();
      const year = date.getFullYear();

      data.push({
        month: shortMonth(date),
        applications: jobs.filter(j => {
          const d = new Date(j.appliedDate);
          return d.getMonth() === month && d.getFullYear() === year;
        }).length
      });
    }
    return data;
  }, [jobs]);

  const positiveRate = jobs.length
    ? Math.round((stats.offers / jobs.length) * 100)
    : 0;

  return (
    <div className="page-content">
      <div className="section-title">
        <h2>Your career performance</h2>
        <p>Insights calculated from your recorded applications.</p>
      </div>

      <div className="stats-grid analytics-stats">
        <StatCard icon={BriefcaseBusiness} label="Total applications" value={stats.total} note="All opportunities" color="purple" />
        <StatCard icon={CalendarDays} label="Interviews" value={stats.interviewing} note="Interview stage" color="blue" />
        <StatCard icon={Award} label="Offers & hired" value={stats.offers} note="Positive outcomes" color="green" />
        <StatCard icon={Target} label="Positive outcome rate" value={`${positiveRate}%`} note="Offers and hired / total" color="orange" />
      </div>

      <div className="analytics-grid">
        <section className="content-card chart-card">
          <div className="card-heading">
            <div>
              <h2>Application trends</h2>
              <p>Applications submitted each month</p>
            </div>
            <TrendingUp size={18} className="accent-text" />
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted)" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} stroke="var(--muted)" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "var(--tooltip-bg)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)" }} />
                <Bar dataKey="applications" fill="var(--accent)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="content-card chart-card">
          <div className="card-heading">
            <div>
              <h2>Status distribution</h2>
              <p>Where your applications stand</p>
            </div>
            <Target size={18} className="accent-text" />
          </div>

          {jobs.length === 0 ? (
            <EmptyState title="No analytics yet" text="Add applications to see your performance." />
          ) : (
            <>
              <div className="donut-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={4}>
                      {statusData.map(item => (
                        <Cell key={item.status} fill={colors[item.status]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "var(--tooltip-bg)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center">
                  <strong>{stats.total}</strong>
                  <span>Applications</span>
                </div>
              </div>
              <div className="chart-legend">
                {statusData.map(item => (
                  <div className="legend-item" key={item.status}>
                    <span className="legend-dot" style={{ background: colors[item.status] }} />
                    {item.name}
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>

      <section className="content-card">
        <div className="card-heading">
          <div>
            <h2>Career insights</h2>
            <p>A quick summary of your current progress</p>
          </div>
          <Sparkles size={18} className="accent-text" />
        </div>

        <div className="insight-grid">
          <div className="insight-item">
            <div className="insight-icon"><BriefcaseBusiness size={18} /></div>
            <div><strong>{stats.total}</strong><span>Total opportunities tracked</span></div>
          </div>
          <div className="insight-item">
            <div className="insight-icon"><Clock3 size={18} /></div>
            <div><strong>{stats.applied}</strong><span>Awaiting a response</span></div>
          </div>
          <div className="insight-item">
            <div className="insight-icon"><Award size={18} /></div>
            <div><strong>{stats.offers}</strong><span>Offers or hired</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function JobTable({ jobs, compact = false, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>COMPANY</th>
            <th>POSITION</th>
            <th>STATUS</th>
            <th>DATE APPLIED</th>
            {!compact && <th>ACTIONS</th>}
          </tr>
        </thead>
        <tbody>
          {jobs.map(job => (
            <tr key={job._id}>
              <td>
                <div className="company-cell">
                  <div className="company-icon"><Building2 size={16} /></div>
                  <strong>{job.company}</strong>
                </div>
              </td>
              <td>{job.position || job.title}</td>
              <td><span className={`status-badge ${job.status}`}>{statusLabel(job.status)}</span></td>
              <td>{formatDate(job.appliedDate)}</td>
              {!compact && (
                <td>
                  <button className="table-action edit-action" title="Edit" onClick={() => onEdit(job)}>
                    <Pencil size={14} />
                  </button>
                  <button className="table-action delete-action" title="Delete" onClick={() => onDelete(job._id)}>
                    <Trash2 size={14} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function statusLabel(status) {
  return status ? status.charAt(0).toUpperCase() + status.slice(1) : "Applied";
}

function EmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><BriefcaseBusiness size={25} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Loading() {
  return (
    <div className="loading-state">
      <div className="loader" />
      <span>Loading your JobTrack workspace...</span>
    </div>
  );
}

export default App;
