
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Home,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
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
      name: "Campus",
      path: "/campus",
      icon: LayoutDashboard,
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: LayoutDashboard,
    },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <div className="navbar-logo-icon">
            <GraduationCap size={26} />
          </div>

          <span>
            NEXORA<span className="logo-dot">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={17} />
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Side */}
        <div className="navbar-actions">
          {isAuthenticated ? (
            <button className="navbar-cta navbar-logout" onClick={logout}>
              {user?.name ? `Logout (${user.name})` : "Logout"}
            </button>
          ) : (
            <Link to="/login" className="navbar-cta">Sign in</Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="mobile-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{link.name}</span>
              </NavLink>
            );
          })}

          {isAuthenticated ? (
            <button className="mobile-nav-cta mobile-nav-button" onClick={() => { logout(); closeMenu(); }}>
              Sign out
            </button>
          ) : (
            <Link to="/login" className="mobile-nav-cta" onClick={closeMenu}>Sign in</Link>
          )}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
