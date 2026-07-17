import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  sendForgotPasswordOtp,
  verifyForgotPasswordOtp,
  resetPassword,
} from "../services/authService";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async (e) => {
    e.preventDefault();

    if (!phone) {
      alert("Please enter phone number");
      return;
    }

    try {
      setLoading(true);

      const res = await sendForgotPasswordOtp({ phone });

      alert("OTP sent successfully ✅");
      setDemoOtp(res.data.demoOtp || "");
      setStep(2);
    } catch (err) {
      alert(err?.response?.data?.message || "OTP sending failed");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();

    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      setLoading(true);

      await verifyForgotPasswordOtp({ phone, otp });

      alert("OTP verified ✅");
      setStep(3);
    } catch (err) {
      alert(err?.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!newPassword) {
      alert("Please enter new password");
      return;
    }

    try {
      setLoading(true);

      await resetPassword({
        phone,
        newPassword,
      });

      alert("Password reset successfully ✅");
      navigate("/login");
    } catch (err) {
      alert(err?.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {step === 1 && (
        <form style={styles.form} onSubmit={sendOtp}>
          <h2 style={styles.title}>Forgot Password</h2>

          <input
            type="tel"
            placeholder="Enter Registered Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          <Link to="/login" style={styles.link}>
            Back to Login
          </Link>
        </form>
      )}

      {step === 2 && (
        <form style={styles.form} onSubmit={verifyOtp}>
          <h2 style={styles.title}>Verify OTP</h2>

          <p style={styles.text}>
            OTP sent to <strong>{phone}</strong>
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
            {loading ? "Verifying..." : "Verify OTP"}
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

      {step === 3 && (
        <form style={styles.form} onSubmit={handleResetPassword}>
          <h2 style={styles.title}>Set New Password</h2>

          <input
            type="password"
            placeholder="Enter New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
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
    background: "#0284c7",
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

  link: {
    textAlign: "center",
    color: "#0284c7",
    fontWeight: "bold",
    textDecoration: "none",
  },

  text: {
    textAlign: "center",
    fontSize: "14px",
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