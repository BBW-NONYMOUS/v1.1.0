import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { List, LayoutDashboard, Box, Users } from "lucide-react";

export default function Sidebar() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar when route changes
  useEffect(() => setShowSidebar(false), [location.pathname]);

  const toggleSidebar = () => setShowSidebar(!showSidebar);

  const links = [
    { to: "/dashboard", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
    { to: "/inventory", icon: <Box size={18} />, label: "Inventory" },
    { to: "/users", icon: <Users size={18} />, label: "Users" },
  ];

  return (
    <>
      {isMobile ? (
        <>
          {/* Mobile Navbar */}
          <div className="bg-dark text-white p-2 d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-bold ms-2">Admin Panel</h5>
            <button className="btn btn-outline-light me-2" onClick={toggleSidebar}>
              <List size={24} />
            </button>
          </div>

          {/* Dropdown Sidebar */}
          {showSidebar && (
            <div className="mobile-sidebar bg-dark text-white p-3">
              <ul className="nav flex-column gap-2">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className={`nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded ${
                        location.pathname === link.to ? "bg-primary" : "hover-glow"
                      }`}
                    >
                      {link.icon} {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showSidebar && (
            <div className="sidebar-overlay" onClick={toggleSidebar}></div>
          )}
        </>
      ) : (
        <>
          {/* Desktop Sidebar */}
          <div className="sidebar bg-dark text-white p-3">
            <h4 className="fw-bold mb-4 text-center">Admin Panel</h4>
            <ul className="nav flex-column gap-2">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded ${
                      location.pathname === link.to ? "bg-primary" : "hover-glow"
                    }`}
                  >
                    {link.icon} {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* Inline styles */}
      <style>{`
        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: 250px;
          height: 100vh;
          z-index: 1050;
        }

        .mobile-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: auto;
          z-index: 1050;
          background-color: #1f1f1f;
        }

        .hover-glow:hover {
          background-color: rgba(255,255,255,0.1);
          transition: 0.3s;
        }

        .sidebar-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          z-index: 1040;
        }
      `}</style>
    </>
  );
}
