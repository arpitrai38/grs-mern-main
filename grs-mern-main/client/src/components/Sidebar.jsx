import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaShieldAlt,
  FaTachometerAlt,
  FaChartBar,
  FaListAlt,
  FaPlusCircle,
  FaUsers,
  FaCamera,
  FaUserCircle,
  FaBuilding,
  FaCalendarAlt,
  FaTags,
  FaSlidersH,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChevronLeft
} from 'react-icons/fa';

const Sidebar = ({ children }) => {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 992) {
      setMobileOpen((prev) => !prev);
    } else {
      setDesktopCollapsed((prev) => !prev);
    }
  };

  const handleCloseSidebar = () => {
    if (window.innerWidth <= 992) {
      setMobileOpen(false);
    } else {
      setDesktopCollapsed(true);
    }
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate('/');
  };

  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get('tab') || '';

  const isAdminRole = role === 'admin' || role === 'superadmin';
  const defaultRoute = role === 'superadmin'
    ? '/admin/manage-entities'
    : role === 'admin'
      ? '/admin/dashboard'
      : '/student/dashboard';

  // Role-scoped modules list
  const getMenuGroups = () => {
    if (role === 'superadmin') {
      return [
        {
          label: 'Governance Modules',
          items: [
            { title: 'Overview (All Entities)', to: '/admin/manage-entities', matchPath: '/admin/manage-entities', matchTab: '', icon: <FaSlidersH size={15} /> },
            { title: 'Affiliated Colleges', to: '/admin/manage-entities?tab=colleges', matchPath: '/admin/manage-entities', matchTab: 'colleges', icon: <FaBuilding size={15} /> },
            { title: 'Academic Sessions', to: '/admin/manage-entities?tab=sessions', matchPath: '/admin/manage-entities', matchTab: 'sessions', icon: <FaCalendarAlt size={15} /> },
            { title: 'Complaint Categories', to: '/admin/manage-entities?tab=types', matchPath: '/admin/manage-entities', matchTab: 'types', icon: <FaTags size={15} /> },
          ]
        },
        {
          label: 'Account',
          items: [
            { title: 'Super Admin Profile', to: '/profile', matchPath: '/profile', matchTab: null, icon: <FaUserCircle size={15} /> },
          ]
        }
      ];
    }

    if (role === 'admin') {
      return [
        {
          label: 'Admin Modules',
          items: [
            { title: 'Console Overview', to: '/admin/dashboard', matchPath: '/admin/dashboard', matchTab: '', icon: <FaTachometerAlt size={15} /> },
            { title: 'Analytics & Charts', to: '/admin/dashboard?tab=analytics', matchPath: '/admin/dashboard', matchTab: 'analytics', icon: <FaChartBar size={15} /> },
            { title: 'Grievance Registry', to: '/admin/dashboard?tab=complaints', matchPath: '/admin/dashboard', matchTab: 'complaints', icon: <FaListAlt size={15} /> },
            { title: 'Enrolled Students', to: '/admin/dashboard?tab=students', matchPath: '/admin/dashboard', matchTab: 'students', icon: <FaUsers size={15} /> },
            { title: 'College Branding', to: '/admin/dashboard?tab=branding', matchPath: '/admin/dashboard', matchTab: 'branding', icon: <FaCamera size={15} /> },
          ]
        },
        {
          label: 'Account',
          items: [
            { title: 'Admin Profile', to: '/profile', matchPath: '/profile', matchTab: null, icon: <FaUserCircle size={15} /> },
          ]
        }
      ];
    }

    // Student
    return [
      {
        label: 'Student Modules',
        items: [
          { title: 'Dashboard Overview', to: '/student/dashboard', matchPath: '/student/dashboard', matchTab: '', icon: <FaTachometerAlt size={15} /> },
          { title: 'Analytics & Charts', to: '/student/dashboard?tab=analytics', matchPath: '/student/dashboard', matchTab: 'analytics', icon: <FaChartBar size={15} /> },
          { title: 'My Grievances', to: '/student/dashboard?tab=grievances', matchPath: '/student/dashboard', matchTab: 'grievances', icon: <FaListAlt size={15} /> },
          { title: 'Raise Complaint', to: '/student/raise-complaint', matchPath: '/student/raise-complaint', matchTab: null, icon: <FaPlusCircle size={15} /> },
        ]
      },
      {
        label: 'Account',
        items: [
          { title: 'My Profile', to: '/profile', matchPath: '/profile', matchTab: null, icon: <FaUserCircle size={15} /> },
        ]
      }
    ];
  };

  const menuGroups = getMenuGroups();

  const isItemActive = (item) => {
    if (location.pathname !== item.matchPath) return false;
    if (item.matchTab === null) return true;
    return currentTab === item.matchTab;
  };

  const displayName = user?.name || (isAdminRole ? 'Administrator' : 'Student');

  return (
    <div className="workspace-shell">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="workspace-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`workspace-sidebar ${mobileOpen ? 'open' : ''} ${desktopCollapsed ? 'collapsed' : ''}`}
        aria-label="Workspace Sidebar"
      >
        {/* Top Brand Header */}
        <div className="sidebar-brand-row">
          <Link to={defaultRoute} className="brand" onClick={() => setMobileOpen(false)}>
            <div className="brand-badge" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
              <FaShieldAlt size={18} />
            </div>
            <span style={{ fontSize: '1.35rem' }}>
              GRS<span style={{ color: 'var(--primary)', marginLeft: '2px' }}>.</span>
            </span>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={handleCloseSidebar}
            title="Close Sidebar"
            aria-label="Close sidebar"
          >
            <FaTimes size={15} />
          </button>
        </div>

        {/* User / Institution Summary Card */}
        <div className="sidebar-user-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {user?.picture ? (
              <img
                src={user.picture}
                alt={displayName}
                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)', flexShrink: 0 }}
              />
            ) : (
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: isAdminRole ? 'var(--text-heading)' : 'var(--primary)',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                fontWeight: '700',
                fontSize: '1rem',
                flexShrink: 0
              }}>
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{
                fontWeight: '700',
                fontSize: '0.92rem',
                color: 'var(--text-heading)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {displayName}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '2px', flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '0.68rem',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  background: isAdminRole ? 'var(--text-heading)' : 'var(--primary)',
                  color: '#FFFFFF',
                  padding: '2px 7px',
                  borderRadius: '9999px',
                  letterSpacing: '0.04em'
                }}>
                  {role}
                </span>
                {user?.collegeCode && (
                  <span style={{
                    fontSize: '0.68rem',
                    fontWeight: '800',
                    color: 'var(--primary)',
                    background: 'var(--primary-light)',
                    padding: '2px 7px',
                    borderRadius: '9999px'
                  }}>
                    {user.collegeCode}
                  </span>
                )}
              </div>
            </div>
          </div>
          {user?.collegeName && (
            <div style={{
              marginTop: '0.6rem',
              paddingTop: '0.55rem',
              borderTop: '1px solid var(--border)',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              {user.collegeLogo && (
                <img
                  src={user.collegeLogo}
                  alt={user.collegeName}
                  style={{ width: '16px', height: '16px', borderRadius: '4px', objectFit: 'contain' }}
                />
              )}
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: '600' }}>
                {user.collegeName}
              </span>
            </div>
          )}
        </div>

        {/* Navigation Modules */}
        <nav className="sidebar-nav-scroll">
          {menuGroups.map((group) => (
            <div key={group.label} className="sidebar-group">
              <div className="sidebar-group-label">{group.label}</div>
              <div className="sidebar-group-items">
                {group.items.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`sidebar-item ${active ? 'active' : ''}`}
                    >
                      <span className="sidebar-item-icon">{item.icon}</span>
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="sidebar-footer">
          <button type="button" onClick={handleLogout} className="sidebar-logout-btn">
            <FaSignOutAlt size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="workspace-main">
        {/* Compact Top Workspace Header */}
        <header className="workspace-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button
              type="button"
              className="workspace-menu-btn"
              onClick={handleToggleSidebar}
              title={desktopCollapsed ? 'Open Sidebar' : 'Toggle Sidebar'}
              aria-label="Toggle navigation sidebar"
            >
              {desktopCollapsed ? <FaBars size={17} /> : <FaChevronLeft size={15} className="desktop-only" />}
              {!desktopCollapsed && <FaBars size={17} className="mobile-only-icon" />}
            </button>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)' }}>
                {role === 'superadmin' ? 'System Governance' : role === 'admin' ? 'Institution Console' : 'Student Portal'}
              </div>
              <div style={{ fontWeight: '700', fontSize: '0.98rem', color: 'var(--text-heading)' }}>
                {user?.collegeName || 'Grievance Redressal System'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/profile" className="user-badge" style={{ textDecoration: 'none' }}>
              {user?.picture ? (
                <img src={user.picture} alt={displayName} style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <FaUserCircle size={18} />
              )}
              <span className="desktop-only">{displayName}</span>
            </Link>
          </div>
        </header>

        <div className="workspace-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
