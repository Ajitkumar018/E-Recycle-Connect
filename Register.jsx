import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  Recycle,
  ArrowRight,
  LogIn,
} from "lucide-react";
import "./Register.css";

function Register({ onRegister, onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !password) {
      alert("Please fill all the fields.");
      return;
    }

    localStorage.setItem(
      "registeredUser",
      JSON.stringify({
        name,
        email,
        phone,
        password,
      })
    );

    alert("Account created successfully! Please login.");

    onRegister();
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-logo">
          <div className="register-icon">
            <Recycle size={27} />
          </div>

          <div>
            <h2>
              Kabadiwala<span>Connect</span>
            </h2>
            <p>Smart E-Waste Management</p>
          </div>
        </div>

        <div className="register-heading">
          <h1>Create your account</h1>
          <p>
            Join KabadiwalaConnect and start managing your e-waste
            responsibly.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>

          <div className="register-input">
            <User size={18} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <label>Email Address</label>

          <div className="register-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>Mobile Number</label>

          <div className="register-input">
            <Phone size={18} />
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <label>Password</label>

          <div className="register-input">
            <Lock size={18} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          <button type="submit" className="register-submit">
            Create Account
            <ArrowRight size={19} />
          </button>
        </form>

        <div className="register-login">
          <span>Already have an account?</span>

          <button onClick={onLogin}>
            <LogIn size={17} />
            Login
          </button>
        </div>

        <p className="register-footer">
          By creating an account, you agree to our Terms & Privacy Policy.
        </p>

      </div>
    </div>
  );
}

export default Register;