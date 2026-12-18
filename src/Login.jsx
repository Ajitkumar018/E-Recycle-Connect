import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Recycle,
  ArrowRight,
  UserPlus,
} from "lucide-react";
import "./Login.css";

function Login({ onLogin, onRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    onLogin();
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="brand-icon">
            <Recycle size={28} />
          </div>

          <div>
            <h2>Kabadiwala<span>Connect</span></h2>
            <p>Smart E-Waste Management</p>
          </div>
        </div>

        <div className="auth-hero">
          <div className="hero-badge">
            <Recycle size={16} />
            AI-Powered Recycling
          </div>

          <h1>
            Give your e-waste
            <br />
            <span>a second life.</span>
          </h1>

          <p>
            Scan, collect, repair and recycle your electronic waste
            with complete digital traceability.
          </p>

          <div className="auth-features">
            <div>
              <strong>AI Scanner</strong>
              <span>Identify & value your e-waste</span>
            </div>

            <div>
              <strong>Smart Pickup</strong>
              <span>Connect with verified collectors</span>
            </div>

            <div>
              <strong>E-Waste Passport</strong>
              <span>Track your device journey</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="mobile-brand">
            <div className="brand-icon">
              <Recycle size={24} />
            </div>
            <h2>Kabadiwala<span>Connect</span></h2>
          </div>

          <div className="auth-heading">
            <h1>Welcome back 👋</h1>
            <p>Login to continue to your dashboard.</p>
          </div>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>

            <div className="input-box">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Password</label>

            <div className="input-box">
              <Lock size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            <div className="forgot-row">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <button type="button" className="forgot-btn">
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="login-btn">
              Login
              <ArrowRight size={19} />
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="register-text">
            Don't have an account?

            <button onClick={onRegister}>
              <UserPlus size={17} />
              Create Account
            </button>
          </div>

          <p className="auth-footer">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;