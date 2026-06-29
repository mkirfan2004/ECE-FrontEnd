import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({ email, password });
      const user = res.data?.user;

      if (!user) {
        alert("Invalid login response");
        return;
      }

      localStorage.setItem("token", res.data.token || "");
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful ✅");

      switch (user.role) {
        case "admin":
          navigate("/admin/bookings");
          break;

        case "vendor":
          navigate("/vendor/dashboard");
          break;

        case "customer":
        default:
          navigate("/customer-dashboard");
          break;
      }
    } catch (err) {
      console.log("Login error:", err);
      alert(err?.response?.data?.message || "Login failed ❌");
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
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <div style={{ textAlign: "right" }}>
          <Link
            to="/forgot-password"
            style={{
              color: "#0284c7",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            Forgot Password?
          </Link>
        </div>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f8fafc",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "350px",
    padding: "30px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    color: "#0f172a",
    marginBottom: "10px",
  },
  input: {
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#38bdf8",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};