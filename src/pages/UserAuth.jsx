import { useState, useContext } from "react";
import "../styles/user-auth.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function UserAuth() {
  const [isRegister, setIsRegister] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    otp: ""
  });

  const {
    register,
    verifyOtpAndLogin,
    login,
    sendForgotPasswordOtp,
    verifyForgotOtp,
    resetPassword
  } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login({
      identifier: form.username,
      password: form.password
    });
    if (success) navigate("/");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const success = await register({
      username: form.username,
      email: form.email,
      password: form.password
    });

    if (success) setOtpSent(true);
  };

  const verifyRegisterOtp = async (e) => {
    e.preventDefault();
    const success = await verifyOtpAndLogin(form.otp);

    if (success) {
      setIsRegister(false);
      setOtpSent(false);

      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        newPassword: "",
        confirmNewPassword: "",
        otp: ""
      });
    }
  };

  const sendForgotOtp = async (e) => {
    e.preventDefault();
    const success = await sendForgotPasswordOtp(form.email);
    if (success) setOtpVerified(false);
  };

  const verifyForgotPasswordOtp = async (e) => {
    e.preventDefault();
    const success = await verifyForgotOtp(form.otp);
    if (success) setOtpVerified(true);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmNewPassword) {
      alert("Passwords do not match");
      return;
    }
    const success = await resetPassword(form.newPassword);
    if (success) navigate("/");
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">QuickBuy</div>
      </nav>

      <div className="container">
        <div className="form-container">

          {!forgotMode && (
            <form
              onSubmit={
                isRegister
                  ? otpSent ? verifyRegisterOtp : handleRegister
                  : handleLogin
              }
            >
              <h2>{isRegister ? "Register" : "Login"}</h2>

              <input
                name="username"
                placeholder="Username or Email"
                value={form.username}
                onChange={handleChange}
                required
              />

              {isRegister && (
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              )}

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required={!otpSent}
              />

              {isRegister && !otpSent && (
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              )}

              {otpSent && (
                <input
                  name="otp"
                  placeholder="Enter OTP"
                  value={form.otp}
                  onChange={handleChange}
                  required
                />
              )}

              <button type="submit">
                {isRegister
                  ? otpSent ? "Verify OTP" : "Register"
                  : "Login"}
              </button>

              <p className="switch">
                {isRegister ? (
                  <span onClick={() => {
                    setIsRegister(false);
                    setOtpSent(false);
                  }}>
                    Already have an account? Login
                  </span>
                ) : (
                  <span onClick={() => setIsRegister(true)}>
                    New user? Register
                  </span>
                )}
              </p>

              {!isRegister && (
                <p className="forgot-password">
                  <span onClick={() => setForgotMode(true)}>
                    Forgot password?
                  </span>
                </p>
              )}
            </form>
          )}

          {forgotMode && (
            <form onSubmit={!otpVerified ? sendForgotOtp : handleResetPassword}>
              <h2>Forgot Password</h2>

              {!otpVerified && (
                <>
                  <input
                    type="email"
                    name="email"
                    placeholder="Registered Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="otp"
                    placeholder="Enter OTP"
                    value={form.otp}
                    onChange={handleChange}
                    required
                  />
                  <button type="button" onClick={verifyForgotPasswordOtp}>
                    Verify OTP
                  </button>
                </>
              )}

              {otpVerified && (
                <>
                  <input
                    type="password"
                    name="newPassword"
                    placeholder="New Password"
                    value={form.newPassword}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="password"
                    name="confirmNewPassword"
                    placeholder="Confirm Password"
                    value={form.confirmNewPassword}
                    onChange={handleChange}
                    required
                  />
                  <button type="submit">Change Password</button>
                </>
              )}

              <p className="switch">
                <span onClick={() => setForgotMode(false)}>
                  Back to Login
                </span>
              </p>
            </form>
          )}

        </div>
      </div>
    </>
  );
}
