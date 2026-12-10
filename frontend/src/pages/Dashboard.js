import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "Segoe UI, sans-serif",
        padding: "30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
          color: "white",
          padding: "30px",
          borderRadius: "25px",
          marginBottom: "25px",
          boxShadow: "0 15px 35px rgba(79,70,229,0.3)",
        }}
      >
        <h1 style={{ margin: 0 }}>👋 Welcome Back, Student</h1>
        <p style={{ marginTop: "10px", opacity: 0.9 }}>
          Track your learning progress and continue your journey.
        </p>
      </div>

      {/* Stats Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            flex: "1",
            minWidth: "220px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>📚 Active Courses</h3>
          <h1 style={{ color: "#4f46e5" }}>12</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            flex: "1",
            minWidth: "220px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>✅ Completion Rate</h3>
          <h1 style={{ color: "#10b981" }}>74%</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            flex: "1",
            minWidth: "220px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>🏆 Certificates</h3>
          <h1 style={{ color: "#f59e0b" }}>5</h1>
        </div>
      </div>

      {/* Progress Section */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "25px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Learning Progress</h2>

        <div
          style={{
            width: "100%",
            height: "18px",
            background: "#e5e7eb",
            borderRadius: "20px",
            overflow: "hidden",
            marginTop: "15px",
          }}
        >
          <div
            style={{
              width: "74%",
              height: "100%",
              background: "linear-gradient(90deg,#4f46e5,#06b6d4)",
            }}
          ></div>
        </div>

        <p style={{ marginTop: "10px", color: "#64748b" }}>
          You have completed 74% of your learning goals.
        </p>
      </div>

      {/* Recent Courses */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Recent Courses</h2>

        <div style={{ marginTop: "15px" }}>
          <p>⚛ React Development - 80%</p>
          <p>🟢 Node.js Backend - 65%</p>
          <p>🍃 MongoDB Mastery - 50%</p>
        </div>

        <button
          onClick={() => navigate("/courses")}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            border: "none",
            borderRadius: "12px",
            background: "#4f46e5",
            color: "white",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          View All Courses
        </button>
      </div>
    </div>
  );
}

export default Dashboard;