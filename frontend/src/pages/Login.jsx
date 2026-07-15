import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email: cleanEmail,
        password,
      });

      const token = res.data?.token;
      const user = res.data?.user;

      if (!token || !user) {
        alert("Invalid login response");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful ✅");

      switch (user.role) {
        case "super_admin":
        case "admin":
          navigate("/admin/dashboard", { replace: true });
          break;

        case "vendor":
          navigate("/vendor/dashboard", { replace: true });
          break;

        case "customer":
          navigate("/customer/dashboard", { replace: true });
          break;

        default:
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          alert("Invalid user role");
          navigate("/login", { replace: true });
      }
    } catch (err) {
      console.error("Login error:", err);

      alert(
        err?.response?.data?.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          autoComplete="email"
          disabled={loading}
        />

        <div style={styles.passwordContainer}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.passwordInput}
            autoComplete="current-password"
            disabled={loading}
          />

          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            style={styles.showPasswordButton}
            disabled={loading}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div style={{ textAlign: "right" }}>
          <Link to="/forgot-password" style={styles.forgotPassword}>
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={styles.registerText}>
          Don&apos;t have an account?{" "}
          <Link to="/register" style={styles.registerLink}>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "20px",
    background: "#f8fafc",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%",
    maxWidth: "350px",
    padding: "30px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
  },

  title: {
    textAlign: "center",
    color: "#0f172a",
    marginBottom: "10px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
  },

  passwordContainer: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    overflow: "hidden",
  },

  passwordInput: {
    flex: 1,
    minWidth: 0,
    padding: "12px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  showPasswordButton: {
    padding: "12px",
    border: "none",
    background: "#e2e8f0",
    color: "#0f172a",
    cursor: "pointer",
    fontWeight: "600",
  },

  forgotPassword: {
    color: "#0284c7",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "bold",
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#38bdf8",
    color: "#ffffff",
    fontWeight: "bold",
  },

  registerText: {
    textAlign: "center",
    margin: 0,
    color: "#64748b",
    fontSize: "14px",
  },

  registerLink: {
    color: "#0284c7",
    fontWeight: "bold",
    textDecoration: "none",
  },
};
