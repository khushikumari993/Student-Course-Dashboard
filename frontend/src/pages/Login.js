import { useNavigate } from "react-router-dom";

function Login() {
 const navigate = useNavigate();
  const handleLogin = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (
    email === "admin@gmail.com" &&
    password === "123456"
  ) {
    navigate("/dashboard");
  } else {
    alert("Invalid Email or Password");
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
          maxWidth: "1000px",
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
              fontSize: "48px",
              marginBottom: "15px",
            }}
          >
            🎓 Learn Smarter
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#cbd5e1",
              lineHeight: "1.7",
            }}
          >
            Track courses, manage learning progress and
            unlock your potential with a modern student dashboard.
          </p>

          <div
            style={{
              marginTop: "30px",
              color: "#93c5fd",
            }}
          >
            ✅ Progress Tracking
            <br />
            ✅ Course Management
            <br />
            ✅ Certification Dashboard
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
              marginBottom: "10px",
              color: "#111827",
            }}
          >
            Welcome Back 👋
          </h2>

          <p
            style={{
              color: "#6b7280",
              marginBottom: "30px",
            }}
          >
            Login to continue your learning journey
          </p>

          <input
          id="email"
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
           id="password"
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
            onClick={handleLogin}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg,#4f46e5,#7c3aed)",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </button>

          <p
            onClick={() => navigate("/register")}
            style={{
              marginTop: "20px",
              textAlign: "center",
              color: "#4f46e5",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Create New Account
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;