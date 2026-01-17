import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [registrationOtp, setRegistrationOtp] = useState(null);
  const [forgotOtp, setForgotOtp] = useState(null);

  const API = "http://localhost:8080/api/users";

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }

    const storedOtp = localStorage.getItem("registrationOtp");
    if (storedOtp) {
      setRegistrationOtp(parseInt(storedOtp));
    }
  }, []);

  const register = async ({ username, email, password }) => {
    try {
      const res = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });

      if (!res.ok) {
        alert("Registration failed");
        return false;
      }

      const generatedOtp = Math.floor(100000 + Math.random() * 900000);

      console.log("REGISTRATION OTP:", generatedOtp);

      setRegistrationOtp(generatedOtp);
      localStorage.setItem("registrationOtp", generatedOtp);

      alert("OTP sent to email");
      return true;
    } catch (err) {
      alert("Backend not reachable");
      return false;
    }
  };

  const verifyOtpAndLogin = async (enteredOtp) => {
    console.log("ENTERED OTP:", enteredOtp);
    console.log("STORED OTP:", registrationOtp);

    if (parseInt(enteredOtp) !== registrationOtp) {
      alert("Invalid OTP");
      return false;
    }

    setRegistrationOtp(null);
    localStorage.removeItem("registrationOtp");

    alert("Registration successful. Please login.");
    return true;
  };

  const login = async ({ identifier, password }) => {
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: identifier, password })
      });

      if (!res.ok) {
        alert("Invalid credentials");
        return false;
      }

      const data = await res.json();

      setUser(data);
      localStorage.setItem("user", JSON.stringify(data));
      setIsLoggedIn(true);

      alert("Login successful");
      return true;
    } catch (err) {
      alert("Backend not reachable");
      return false;
    }
  };

  const sendForgotPasswordOtp = async () => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000);
    console.log("FORGOT OTP:", generatedOtp);
    setForgotOtp(generatedOtp);
    alert("Forgot password OTP sent");
    return true;
  };

  const verifyForgotOtp = async (enteredOtp) => {
    if (parseInt(enteredOtp) === forgotOtp) {
      setForgotOtp(null);
      return true;
    } else {
      alert("Invalid OTP");
      return false;
    }
  };

  const resetPassword = async () => {
    alert("Password reset successful");
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        register,
        verifyOtpAndLogin,
        login,
        sendForgotPasswordOtp,
        verifyForgotOtp,
        resetPassword,
        logout,
        isLoggedIn,
        user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
