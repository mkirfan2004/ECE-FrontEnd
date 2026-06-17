import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  sendRegisterOtp,
  verifyRegisterOtp,
} from "../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const [otp, setOtp] = useState("");
  const [demoOtp, setDemoOtp] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !password) {
      alert("Please fill all fields");
      return;
    }

    if (phone.length < 10) {
      alert("Please enter a valid phone number");
      return;
    }

    setLoading(true);

    try {
      const res = await sendRegisterOtp({
        name,
        email,
        phone,
        password,
        role,
      });

      alert("OTP sent successfully ✅");

      setDemoOtp(res.data.demoOtp || "");
      setStep(2);
    } catch (err) {
      alert(err?.response?.data?.message || "OTP sending failed");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    setLoading(true);

    try {
      await verifyRegisterOtp({
        phone,
        otp,
      });

      alert("Account created successfully ✅");
      navigate("/login");
    } catch (err) {
      alert(err?.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {step === 1 ? (
        <form style={styles.form} onSubmit={handleSendOtp}>
          <h2 style={styles.title}>Create Account</h2>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="tel"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.input}
          >
            <option value="customer">Customer</option>
            <option value="vendor">Vendor</option>
          </select>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          <p style={styles.text}>
            Already have an account?{" "}
            <Link to="/login" style={styles.link}>
              Login
            </Link>
          </p>
        </form>
      ) : (
        <form style={styles.form} onSubmit={handleVerifyOtp}>
          <h2 style={styles.title}>Verify Phone OTP</h2>

          <p style={styles.text}>
            OTP sent to: <strong>{phone}</strong>
          </p>

          {demoOtp && (
            <p style={styles.otpBox}>
              Demo OTP: <strong>{demoOtp}</strong>
            </p>
          )}

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP & Create Account"}
          </button>

          <button
            type="button"
            style={styles.backButton}
            onClick={() => setStep(1)}
          >
            Back
          </button>
        </form>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f8fafc",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "380px",
    padding: "30px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    color: "#0f172a",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    outline: "none",
  },

  button: {
    padding: "12px",
    background: "#22c55e",
    border: "none",
    color: "#fff",
    fontWeight: "bold",
    borderRadius: "8px",
    cursor: "pointer",
  },

  backButton: {
    padding: "12px",
    background: "#64748b",
    border: "none",
    color: "#fff",
    fontWeight: "bold",
    borderRadius: "8px",
    cursor: "pointer",
  },

  text: {
    textAlign: "center",
    fontSize: "14px",
  },

  link: {
    color: "#0284c7",
    fontWeight: "bold",
    textDecoration: "none",
  },

  otpBox: {
    background: "#e0f2fe",
    color: "#0369a1",
    padding: "10px",
    borderRadius: "8px",
    textAlign: "center",
    fontSize: "14px",
  },
};