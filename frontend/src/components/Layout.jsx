import { Outlet, useLocation } from 'react-router-dom';
import { Bell, Search, BriefcaseBusiness } from 'lucide-react';
import Sidebar from './Sidebar';

const pageInfo = {
  '/': ['Dashboard Overview', 'Welcome back! Here is what is happening with your job search today.'],
  '/applications': ['My Applications', 'Manage every opportunity in one place.'],
  '/analytics': ['Analytics Overview', 'Understand your job search performance.'],
};

function Layout() {
  const location = useLocation();
  const info = pageInfo[location.pathname] || pageInfo['/'];

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="top-search">
            <Search size={17} />
            <input placeholder="Search applications, companies..." />
          </div>

          <div className="topbar-right">
            <button className="notification-btn" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="top-profile">
              <div className="top-avatar"><BriefcaseBusiness size={17} /></div>
              <div>
                <strong>Job Seeker</strong>
                <small>Candidate</small>
              </div>
            </div>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <h1>{info[0]}</h1>
            <p>{info[1]}</p>
          </div>
          <span className="heading-date">
            {new Date().toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </span>
        </section>

        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
