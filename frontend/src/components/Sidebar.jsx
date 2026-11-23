
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  Home,
  Settings,
  GraduationCap,
  X,
} from "lucide-react";

function Sidebar({ isOpen = false, onClose = () => {} }) {
  const menuItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "AI Assistant",
      path: "/assistant",
      icon: MessageSquare,
    },
    {
      name: "Campus Services",
      path: "/campus",
      icon: GraduationCap,
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: GraduationCap,
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-brand-icon">
              <GraduationCap size={23} />
            </div>
            <span>NEXORA</span>
          </div>

          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section-label">
          MAIN MENU
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-section-label">
            PREFERENCES
          </div>

          <div className="sidebar-link sidebar-disabled">
            <Settings size={19} />
            <span>Settings</span>
            <span className="coming-soon">Soon</span>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">N</div>

            <div className="profile-info">
              <h4>NEXORA Student</h4>
              <p>Student Account</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
