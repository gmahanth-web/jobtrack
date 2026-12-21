import { useEffect, useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  BriefcaseBusiness,
} from 'lucide-react';

const API_URL = 'http://localhost:5000/api/job-applications';

const statusOptions = [
  { value: 'applied', label: 'Applied' },
  { value: 'interviewing', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'hired', label: 'Hired' },
];

const emptyForm = () => ({
  company: '',
  role: '',
  status: 'applied',
  date: new Date().toISOString().slice(0, 10),
});

function Applications() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to load applications');
      }

      setJobs(result.data || []);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    const payload = {
      company: form.company.trim(),
      title: form.role.trim(),
      position: form.role.trim(),
      status: form.status,
      appliedDate: form.date,
    };

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save application');
      }

      const wasEditing = Boolean(editingId);
      await loadJobs();
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm());
      setSuccess(wasEditing
        ? 'Application updated successfully.'
        : 'Application added successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (job) => {
    setForm({
      company: job.company,
      role: job.position || job.title,
      status: job.status,
      date: job.appliedDate
        ? new Date(job.appliedDate).toISOString().slice(0, 10)
        : '',
    });

    setEditingId(job._id);
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return;
    }

    try {
      setError('');
      setSuccess('');

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete application');
      }

      setJobs((previous) => previous.filter((job) => job._id !== id));
      setSuccess('Application deleted successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const term = search.toLowerCase();

    const matchesSearch =
      `${job.company} ${job.position || job.title}`
        .toLowerCase()
        .includes(term);

    const matchesStatus = filter === 'all' || job.status === filter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="page-content">
      <div className="page-toolbar">
        <div>
          <h2>All applications</h2>
          <p>Keep every opportunity organized in one place.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setForm(emptyForm());
            setEditingId(null);
            setError('');
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add application
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <section className="content-card">
        <div className="filter-toolbar">
          <div className="search-field">
            <Search size={18} />
            <input
              placeholder="Search company or position..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All statuses</option>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {showForm && (
          <form className="application-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <div>
                <h3>{editingId ? 'Edit application' : 'New application'}</h3>
                <p>Enter your job application details.</p>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setError('');
                }}
                aria-label="Close form"
              >
                <X size={19} />
              </button>
            </div>

            <div className="form-grid">
              <label>
                Company name *
                <input
                  name="company"
                  placeholder="e.g. Microsoft"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Job position *
                <input
                  name="role"
                  placeholder="e.g. Software Engineer"
                  value={form.role}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Application status *
                <select name="status" value={form.status} onChange={handleChange}>
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Date applied *
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="form-actions">
              <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="primary-btn" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Update application' : 'Save application'}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="empty-state">Loading applications...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="empty-state">
            <BriefcaseBusiness size={32} />
            <h3>No applications found</h3>
            <p>Try another search or add a new application.</p>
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
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job._id}>
                    <td><strong>{job.company}</strong></td>
                    <td>{job.position || job.title}</td>
                    <td>
                      {job.appliedDate
                        ? new Date(job.appliedDate).toLocaleDateString()
                        : '—'}
                    </td>
                    <td>
                      <span className={`status-badge ${job.status}`}>
                        {statusOptions.find((s) => s.value === job.status)?.label || job.status}
                      </span>
                    </td>
                    <td>
                      <button className="table-action edit-action" onClick={() => handleEdit(job)} aria-label="Edit">
                        <Pencil size={16} />
                      </button>
                      <button className="table-action delete-action" onClick={() => handleDelete(job._id)} aria-label="Delete">
                        <Trash2 size={16} />
                      </button>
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

export default Applications;
