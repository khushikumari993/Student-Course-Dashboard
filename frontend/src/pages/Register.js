import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [message, setMessage] = useState("");

const handleRegister = async () => {
  if (!name.trim() || !email.trim() || !password) {
    setMessage("Please fill all details!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.msg || "Registration failed");
    }

    setMessage("Registration Successful!");
    setName("");
    setEmail("");
    setPassword("");

  } catch (error) {
    setMessage(error.message || "Server connection failed!");
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#4338ca)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1050px",
          display: "flex",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        }}
      >
        {/* Left Side */}
        <div
          style={{
            flex: 1,
            padding: "60px",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              fontSize: "46px",
              marginBottom: "15px",
            }}
          >
            🚀 Join The Future
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#cbd5e1",
              lineHeight: "1.7",
            }}
          >
            Create your account and start managing courses,
            learning goals, certifications and progress in one place.
          </p>

          <div
            style={{
              marginTop: "30px",
              color: "#93c5fd",
              lineHeight: "2",
            }}
          >
            ✅ Personalized Dashboard <br />
            ✅ Track Learning Progress <br />
            ✅ Course Management <br />
            ✅ Certificates & Achievements
          </div>
        </div>

        {/* Right Side */}
        <div
          style={{
            flex: 1,
            background: "white",
            padding: "60px",
          }}
        >
          <h2
            style={{
              fontSize: "34px",
              color: "#111827",
              marginBottom: "10px",
            }}
          >
            Create Account ✨
          </h2>

          <p
            style={{
              color: "#6b7280",
              marginBottom: "30px",
            }}
          >
            Join thousands of learners today.
          </p>

          <input
          value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Full Name"
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              borderRadius: "12px",
              border: "1px solid #d1d5db",
            }}
          />

          <input
          value={email}
           onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email Address"
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              borderRadius: "12px",
              border: "1px solid #d1d5db",
            }}
          />

          <input
          value={password}
           onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "20px",
              borderRadius: "12px",
              border: "1px solid #d1d5db",
            }}
          />

          <button
          type="button"
           onClick={handleRegister}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg,#06b6d4,#3b82f6)",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Create Account
          </button>
          <p style={{ textAlign: "center", color: "green" }}>
  {message}
</p>

          <p
            onClick={() => navigate("/")}
            style={{
              marginTop: "20px",
              textAlign: "center",
              color: "#2563eb",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Already have an account? Login
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;