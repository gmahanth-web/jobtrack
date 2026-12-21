import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Bell,
  Settings,
  Sparkles
} from "lucide-react";

function Sidebar({ mobileMenu, closeMenu }) {
  const menu = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/applications", label: "Applications", icon: BriefcaseBusiness },
    { to: "/analytics", label: "Analytics", icon: ChartNoAxesCombined }
  ];

  const preferences = [
    { to: "/notifications", label: "Notifications", icon: Bell },
    { to: "/settings", label: "Settings", icon: Settings }
  ];

  const renderLink = ({ to, label, icon: Icon, end }) => (
    <NavLink
      key={to}
      to={to}
      end={end}
      onClick={closeMenu}
      className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-icon"><BriefcaseBusiness size={21} /></div>
        <div>
          <span className="brand-name">JobTrack<span className="brand-dot">.</span></span>
          <small className="brand-subtitle">CAREER WORKSPACE</small>
        </div>
      </div>

      <div className="sidebar-label">MAIN MENU</div>
      <nav className="sidebar-menu">{menu.map(renderLink)}</nav>

      <div className="sidebar-spacer" />
      <div className="sidebar-label">PREFERENCES</div>
      <nav className="sidebar-bottom-links">{preferences.map(renderLink)}</nav>

      <div className="sidebar-tip">
        <div className="tip-icon"><Sparkles size={17} /></div>
        <strong>Your next opportunity awaits.</strong>
        <p>Stay consistent. Every application is a step forward.</p>
      </div>

      <div className="profile">
        <div className="avatar">J</div>
        <div>
          <strong>Job Seeker</strong>
          <small>Candidate account</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
