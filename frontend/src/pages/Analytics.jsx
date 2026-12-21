import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { ChartNoAxesCombined, Target, Trophy } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/job-applications';

const statusConfig = [
  { key: 'applied', label: 'Applied', color: '#7189F5' },
  { key: 'interviewing', label: 'Interview', color: '#A78BFA' },
  { key: 'offer', label: 'Offer', color: '#34B88A' },
  { key: 'hired', label: 'Hired', color: '#16865E' },
  { key: 'rejected', label: 'Rejected', color: '#F17B85' },
];

function Analytics() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load analytics');
        }

        setJobs(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  const statusData = statusConfig.map((status) => ({
    name: status.label,
    value: jobs.filter((job) => job.status === status.key).length,
    color: status.color,
  }));

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const now = new Date();
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);

    const count = jobs.filter((job) => {
      if (!job.appliedDate) return false;
      const applied = new Date(job.appliedDate);

      return (
        applied.getFullYear() === date.getFullYear() &&
        applied.getMonth() === date.getMonth()
      );
    }).length;

    return {
      month: date.toLocaleString('en', { month: 'short' }),
      applications: count,
    };
  });

  const positive = jobs.filter(
    (job) => ['offer', 'hired'].includes(job.status)
  ).length;

  const interviewCount = jobs.filter(
    (job) => job.status === 'interviewing'
  ).length;

  const positiveRate = jobs.length
    ? Math.round((positive / jobs.length) * 100)
    : 0;

  const interviewRate = jobs.length
    ? Math.round((interviewCount / jobs.length) * 100)
    : 0;

  if (loading) {
    return <div className="page-content"><div className="empty-state">Loading analytics...</div></div>;
  }

  return (
    <div className="page-content">
      <div className="section-title">
        <div>
          <h2>Performance overview</h2>
          <p>Insights based on your saved applications.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid analytics-stats">
        <div className="stat-card">
          <div className="stat-icon purple"><ChartNoAxesCombined size={21} /></div>
          <p>Total applications</p>
          <h3>{jobs.length}</h3>
          <small>Recorded applications</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><Target size={21} /></div>
          <p>Interview rate</p>
          <h3>{interviewRate}%</h3>
          <small>Applications reaching interviews</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><Trophy size={21} /></div>
          <p>Offers and hired</p>
          <h3>{positive}</h3>
          <small>{positiveRate}% of all applications</small>
        </div>
      </section>

      <section className="analytics-grid">
        <div className="content-card chart-card">
          <div className="card-heading">
            <div>
              <h2>Application activity</h2>
              <p>Applications submitted over the last six months.</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEEEF5" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="applications" fill="#8065E8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="content-card chart-card">
          <div className="card-heading">
            <div>
              <h2>Status distribution</h2>
              <p>Where your applications stand.</p>
            </div>
          </div>

          <div className="chart-container">
            {jobs.length === 0 ? (
              <div className="empty-state">Add applications to see your status breakdown.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData.filter((item) => item.value > 0)}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={4}
                  >
                    {statusData
                      .filter((item) => item.value > 0)
                      .map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="chart-legend">
            {statusData.map((item) => (
              <div className="legend-item" key={item.name}>
                <span className="legend-dot" style={{ background: item.color }} />
                <span>{item.name}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Analytics;
