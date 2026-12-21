import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BriefcaseBusiness,
  Send,
  CalendarCheck,
  Trophy,
  ArrowUpRight,
  Clock3,
} from 'lucide-react';

const API_URL = 'http://localhost:5000/api/job-applications';

const statusLabels = {
  applied: 'Applied',
  interviewing: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  hired: 'Hired',
};

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load applications');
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

  const count = (status) =>
    jobs.filter((job) => job.status === status).length;

  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Applications',
      value: jobs.length,
      icon: BriefcaseBusiness,
      color: 'purple',
      note: 'All tracked applications',
    },
    {
      title: 'Applied',
      value: count('applied'),
      icon: Send,
      color: 'blue',
      note: 'Successfully submitted',
    },
    {
      title: 'Interviews',
      value: count('interviewing'),
      icon: CalendarCheck,
      color: 'orange',
      note: 'Interview opportunities',
    },
    {
      title: 'Offers & Hired',
      value: count('offer') + count('hired'),
      icon: Trophy,
      color: 'green',
      note: 'Positive outcomes',
    },
  ];

  return (
    <div className="page-content">
      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-tag">YOUR CAREER JOURNEY</span>
          <h2>Make your next move<br />your best move.</h2>
          <p>Stay focused, stay organized and turn opportunities into achievements.</p>
          <Link to="/applications" className="hero-button">
            Manage applications <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="hero-decoration">✦</div>
      </section>

      <div className="section-title">
        <div>
          <h2>Your overview</h2>
          <p>A quick look at your job search progress.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>
              <p>{stat.title}</p>
              <h3>{loading ? '—' : stat.value}</h3>
              <small>{stat.note}</small>
            </div>
          );
        })}
      </section>

      <section className="content-card">
        <div className="card-heading">
          <div>
            <h2>Recent applications</h2>
            <p>Your latest job application activity.</p>
          </div>
          <Link to="/applications" className="text-link">
            View all <ArrowUpRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="empty-state">Loading your applications...</div>
        ) : recentJobs.length === 0 ? (
          <div className="empty-state">
            <BriefcaseBusiness size={30} />
            <h3>Your journey starts here</h3>
            <p>You haven't added any applications yet.</p>
            <Link to="/applications" className="primary-btn">
              Add your first application
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>POSITION</th>
                  <th>DATE APPLIED</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {recentJobs.map((job) => (
                  <tr key={job._id}>
                    <td><strong>{job.company}</strong></td>
                    <td>{job.position || job.title}</td>
                    <td>
                      <Clock3 size={14} className="inline-icon" />
                      {job.appliedDate
                        ? new Date(job.appliedDate).toLocaleDateString()
                        : '—'}
                    </td>
                    <td>
                      <span className={`status-badge ${job.status}`}>
                        {statusLabels[job.status] || job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
