import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Avatar from "./Avatar.jsx";
import NotificationBell from "./NotificationBell.jsx";

const menus = {
  ohrm: [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Application", path: "/application" },
    { label: "With Requirements", path: "/with-requirements" },
    { label: "Without Requirements", path: "/without-requirements" },
    { label: "Ranking", path: "/ranking" },
    { label: "Archive", path: "/archive" },
    { label: "AI Assistant", path: "/ai-assistant" },
    { label: "Profile", path: "/profile" },
  ],
  committee: [
    { label: "Dashboard", path: "/committee/dashboard" },
    { label: "For Evaluation", path: "/committee/for-evaluation" },
    { label: "Ranking", path: "/committee/ranking" },
    { label: "AI Assistant", path: "/committee/ai-assistant" },
    { label: "Profile", path: "/committee/profile" },
  ],
  applicant: [
    { label: "Dashboard", path: "/applicant/dashboard" },
    { label: "Application", path: "/applicant/application" },
    { label: "Notification", path: "/applicant/notification" },
    { label: "History", path: "/applicant/history" },
    { label: "Profile", path: "/applicant/profile" },
  ],
};


const sampleUsers = {
  ohrm: {
    name: "John E. Leroto",
    email: "john.leroto@msunaawan.edu.ph",
    position: "Instructor I",
    unit: "College of Business and IT",
  },
  committee: {
    name: "Maria C. Dela Cruz",
    email: "maria.delacruz@msunaawan.edu.ph",
    position: "Professor I",
    unit: "PRAISE Committee",
  },
  applicant: {
    name: "Juan Juanito P. Dela",
    email: "juanjuanito.dela@msunaawan.edu.ph",
    position: "Instructor I",
    unit: "College of Business and IT",
  },
};

export default function Layout({ role = "ohrm" }) {
  const menu = menus[role];
  const isApplicant = role === "applicant";
  const [showLogout, setShowLogout] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(sampleUsers[role]);
  const location = useLocation();
  const navigate = useNavigate();

  const current = menu.find(
    (item) =>
      location.pathname === item.path ||
      location.pathname.startsWith(item.path + "/")
  );
    const title =
    location.pathname === "/with-requirements/new"
      ? "Add Award"
      : current
        ? current.label
        : "e-PRS";
  const onApplicantHome =
    isApplicant && location.pathname === "/applicant/dashboard";
  const firstName = user.name.split(" ")[0];
  const isDetail = current && location.pathname !== current.path;
  const showBell =
    location.pathname === "/dashboard" ||
    location.pathname === "/committee/dashboard";

  function handleLogout() {
    setShowLogout(false);
    localStorage.removeItem("eprs_user");
    navigate("/");
  }

  return (
    <div className="app">
      {menuOpen && (
        <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)} />
      )}

      <aside className={menuOpen ? "sidebar open" : "sidebar"}>
        <div className="sidebar-brand">
          <img
            src="/logo.png"
            alt="MSU logo"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <span>e-PRS</span>
        </div>

        <nav className="nav">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-btn active" : "nav-btn"
              }
            >
              {item.label}
            </NavLink>
          ))}
          {isApplicant && <hr className="nav-divider" />}
          <button
            className="nav-btn"
            onClick={() => {
              setMenuOpen(false);
              setShowLogout(true);
            }}
          >
            Logout
          </button>
        </nav>
      </aside>

      <div className="main">
        <header className={onApplicantHome ? "topbar is-home" : "topbar"}>
          <div className="topbar-left">
            {isDetail ? (
              <button
                className="hamburger"
                onClick={() => navigate(-1)}
                aria-label="Go back"
              >
                ←
              </button>
            ) : (
              <button
                className="hamburger"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                ☰
              </button>
            )}
            {onApplicantHome ? (
              <div>
                <div>Welcome, {firstName}!</div>
                <div className="topbar-sub">
                  Employee Performance Rewards System
                </div>
              </div>
            ) : (
              <span>{title}</span>
            )}
          </div>
          <div className="topbar-user">
            {showBell && <NotificationBell key={role} role={role} />}
            <span>{user.name}</span>
            <Avatar name={user.name} size="sm" />
          </div>
        </header>
        <main className="content">
          <Outlet context={{ user, setUser }} />
        </main>
      </div>

      {showLogout && (
        <div className="overlay">
          <div className="modal">
            <h3>Log out of e-PRS?</h3>
            <p>
              You will need to log in again to use the system.
              <br />
              Please save your work before you log out.
            </p>
            <div className="modal-actions">
              <button
                className="btn-outline"
                onClick={() => setShowLogout(false)}
              >
                Cancel
              </button>
              <button className="btn-gold" onClick={handleLogout}>
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}