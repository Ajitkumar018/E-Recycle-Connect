import { useState } from "react";

import {
  LayoutDashboard,
  ScanLine,
  ShieldCheck,
  Recycle,
  WalletCards,
  Leaf,
  PackageCheck,
  ArrowUpRight,
  MapPin,
  Clock3,
  LogOut,
  User,
  ChevronRight,
} from "lucide-react";

import Scanner from "./Scanner";
import Passport from "./Passport";
import Login from "./Login";
import Register from "./Register";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const [authPage, setAuthPage] = useState(
    localStorage.getItem("isLoggedIn") === "true"
      ? "dashboard"
      : "login"
  );

  /*
   * ============================
   * AUTHENTICATION
   * ============================
   */

  if (authPage === "login") {
    return (
      <Login
        onLogin={() => {
          localStorage.setItem("isLoggedIn", "true");
          setAuthPage("dashboard");
        }}
        onRegister={() => {
          setAuthPage("register");
        }}
      />
    );
  }

  if (authPage === "register") {
    return (
      <Register
        onRegister={() => {
          setAuthPage("login");
        }}
        onLogin={() => {
          setAuthPage("login");
        }}
      />
    );
  }

  /*
   * ============================
   * LOGOUT
   * ============================
   */

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setActivePage("dashboard");
    setAuthPage("login");
  };

  /*
   * ============================
   * SIDEBAR
   * ============================
   */

  const renderSidebar = () => {
    return (
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Recycle size={24} />
          </div>

          <div className="brand-text">
            <h2>Kabadiwala</h2>
            <span>CONNECT</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MAIN MENU</p>

          <button
            className={
              activePage === "dashboard"
                ? "nav-button active"
                : "nav-button"
            }
            onClick={() => setActivePage("dashboard")}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className={
              activePage === "scanner"
                ? "nav-button active"
                : "nav-button"
            }
            onClick={() => setActivePage("scanner")}
          >
            <ScanLine size={19} />
            <span>AI Scanner</span>
            <span className="new-badge">AI</span>
          </button>

          <button
            className={
              activePage === "passport"
                ? "nav-button active"
                : "nav-button"
            }
            onClick={() => setActivePage("passport")}
          >
            <ShieldCheck size={19} />
            <span>E-Waste Passport</span>
          </button>
        </div>

        <div className="sidebar-spacer"></div>

        <div className="sidebar-user">
          <div className="user-avatar">
            <User size={18} />
          </div>

          <div className="user-info">
            <strong>
              {localStorage.getItem("userEmail") || "Eco User"}
            </strong>
            <span>Consumer Account</span>
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>
    );
  };

  /*
   * ============================
   * TOPBAR
   * ============================
   */

  const renderTopbar = (title, subtitle) => {
    return (
      <header className="topbar">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <div className="topbar-right">
          <div className="location-pill">
            <MapPin size={16} />
            <span>Balaghat, MP</span>
          </div>

          <div className="profile-circle">
            <User size={18} />
          </div>
        </div>
      </header>
    );
  };

  /*
   * ============================
   * DASHBOARD
   * ============================
   */

  const renderDashboard = () => {
    return (
      <>
        {renderTopbar(
          "Good evening 👋",
          "Track, recycle and give your e-waste a second life."
        )}

        <main className="dashboard-content">
          {/* HERO */}

          <section className="hero-card">
            <div className="hero-content">
              <span className="hero-tag">
                <SparklesIcon />
                SMART E-WASTE MANAGEMENT
              </span>

              <h2>
                Turn your old electronics
                <br />
                into a <span>better tomorrow.</span>
              </h2>

              <p>
                Scan your e-waste with AI, get an estimated value,
                schedule a pickup and track its complete journey.
              </p>

              <button
                className="hero-button"
                onClick={() => setActivePage("scanner")}
              >
                <ScanLine size={19} />
                Scan My E-Waste
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="hero-visual">
              <div className="hero-circle hero-circle-one"></div>
              <div className="hero-circle hero-circle-two"></div>

              <div className="hero-device">
                <Recycle size={64} />
              </div>
            </div>
          </section>

          {/* STATS */}

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon recycle-icon">
                <Recycle size={22} />
              </div>

              <div className="stat-info">
                <span>Items Recycled</span>
                <strong>24</strong>
                <small>
                  <ArrowUpRight size={13} />
                  +12% this month
                </small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon wallet-icon">
                <WalletCards size={22} />
              </div>

              <div className="stat-info">
                <span>Value Recovered</span>
                <strong>₹12.4K</strong>
                <small>
                  <ArrowUpRight size={13} />
                  +18% this month
                </small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon leaf-icon">
                <Leaf size={22} />
              </div>

              <div className="stat-info">
                <span>CO₂ Saved</span>
                <strong>38.6 kg</strong>
                <small>
                  <ArrowUpRight size={13} />
                  +24% this month
                </small>
              </div>
            </div>
          </section>

          {/* MAIN GRID */}

          <section className="dashboard-grid">
            {/* JOURNEY */}

            <div className="dashboard-card journey-card">
              <div className="card-header">
                <div>
                  <h3>Recent E-Waste Journey</h3>
                  <p>Track your latest electronic item</p>
                </div>

                <button
                  className="text-button"
                  onClick={() => setActivePage("passport")}
                >
                  View Passport
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="journey-device">
                <div className="device-icon">
                  <SmartphoneIcon />
                </div>

                <div className="device-details">
                  <strong>Samsung Galaxy Smartphone</strong>
                  <span>Mobile Phone • Good Condition</span>
                </div>

                <div className="device-status">
                  <span className="status-dot"></span>
                  In Progress
                </div>
              </div>

              <div className="journey-timeline">
                <div className="timeline-item completed">
                  <div className="timeline-dot">
                    <PackageCheck size={14} />
                  </div>

                  <div>
                    <strong>Pickup Completed</strong>
                    <span>24 Sep 2026 • 09:15 PM</span>
                  </div>
                </div>

                <div className="timeline-line"></div>

                <div className="timeline-item active">
                  <div className="timeline-dot">
                    <Recycle size={14} />
                  </div>

                  <div>
                    <strong>Repair & Refurbishment</strong>
                    <span>Currently processing</span>
                  </div>
                </div>

                <div className="timeline-line"></div>

                <div className="timeline-item pending">
                  <div className="timeline-dot">
                    <Clock3 size={14} />
                  </div>

                  <div>
                    <strong>Final Outcome</strong>
                    <span>Pending</span>
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK ACTIONS */}

            <div className="dashboard-card quick-card">
              <div className="card-header">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Manage your e-waste</p>
                </div>
              </div>

              <button
                className="quick-action"
                onClick={() => setActivePage("scanner")}
              >
                <div className="quick-action-icon">
                  <ScanLine size={20} />
                </div>

                <div>
                  <strong>Scan E-Waste</strong>
                  <span>Identify device & estimate value</span>
                </div>

                <ChevronRight size={18} />
              </button>

              <button
                className="quick-action"
                onClick={() => setActivePage("passport")}
              >
                <div className="quick-action-icon">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <strong>View Passport</strong>
                  <span>Track your e-waste journey</span>
                </div>

                <ChevronRight size={18} />
              </button>

              <div className="impact-box">
                <div className="impact-icon">
                  <Leaf size={20} />
                </div>

                <div>
                  <strong>Your Impact</strong>
                  <span>
                    You have helped keep 24 electronics
                    in the circular economy.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM INFO */}

          <section className="dashboard-bottom">
            <div className="info-card">
              <div className="info-icon">
                <ShieldCheck size={22} />
              </div>

              <div>
                <strong>Verified & Traceable</strong>
                <p>
                  Every collected item receives a unique
                  E-Waste Passport.
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Recycle size={22} />
              </div>

              <div>
                <strong>Repair Before Recycling</strong>
                <p>
                  Our AI helps identify devices that can
                  get a second life.
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Leaf size={22} />
              </div>

              <div>
                <strong>Make an Impact</strong>
                <p>
                  Track the environmental impact of your
                  responsible e-waste disposal.
                </p>
              </div>
            </div>
          </section>
        </main>
      </>
    );
  };

  /*
   * ============================
   * MAIN PAGE
   * ============================
   */

  return (
    <div className="app-shell">
      {renderSidebar()}

      <div className="main-content">
        {activePage === "scanner" && (
          <>
            {renderTopbar(
              "AI E-Waste Scanner",
              "Identify your device and discover its next best step."
            )}

            <div className="page-content">
              <Scanner
                onOpenPassport={() => {
                  setActivePage("passport");
                }}
              />
            </div>
          </>
        )}

        {activePage === "passport" && (
          <>
            {renderTopbar(
              "E-Waste Passport",
              "Track the complete lifecycle of your electronic item."
            )}

            <div className="page-content">
              <Passport />
            </div>
          </>
        )}

        {activePage === "dashboard" && renderDashboard()}
      </div>
    </div>
  );
}

/*
 * Small helper icons
 * Kept outside App so they don't recreate
 * unnecessarily on every render.
 */

function SparklesIcon() {
  return (
    <span className="sparkles-mini">
      ✦
    </span>
  );
}

function SmartphoneIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="5"
        y="2"
        width="14"
        height="20"
        rx="2"
      />
      <line
        x1="12"
        y1="18"
        x2="12.01"
        y2="18"
      />
    </svg>
  );
}

export default App;