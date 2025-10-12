import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const [stats, setStats] = useState({ active: 0, offline: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users/stats");
      setStats(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching user stats:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const data = {
    labels: ["Active Users", "Offline Users"],
    datasets: [
      {
        label: "User Activity",
        data: [stats.active, stats.offline],
        backgroundColor: ["#0d6efd", "#dc3545"],
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "User Activity Overview" },
    },
  };

  return (
    <div className="dashboard-wrapper d-flex">
      <Sidebar />

      <div className="dashboard-content flex-grow-1 p-3 p-md-4">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
          <h3 className="fw-bold text-gradient mb-0 text-center text-md-start">
            Dashboard Monitoring
          </h3>
          <button className="btn-logout px-4 fw-semibold" onClick={logout}>
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3 text-center bg-light">
              <h6 className="fw-bold text-primary">Active Users</h6>
              <h2 className="fw-bold text-success">{stats.active}</h2>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3 text-center bg-light">
              <h6 className="fw-bold text-danger">Offline Users</h6>
              <h2 className="fw-bold text-danger">{stats.offline}</h2>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card border-0 shadow-sm rounded-4 p-3 text-center bg-light">
              <h6 className="fw-bold text-secondary">Total Users</h6>
              <h2 className="fw-bold text-dark">{stats.total}</h2>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="card border-0 shadow-lg rounded-4 p-4 bg-white">
          <h5 className="text-center fw-bold text-secondary mb-3">
            User Activity Chart
          </h5>
          {loading ? (
            <p className="text-center text-muted">Loading data...</p>
          ) : (
            <div style={{ height: "350px" }}>
              <Bar data={data} options={options} />
            </div>
          )}
        </div>
      </div>

      {/* CSS Styling */}
      <style>{`
        .dashboard-wrapper {
          min-height: 100vh;
          background: #f8f9fa;
        }

        .dashboard-content {
          width: 100%;
          margin-left: 250px;
          transition: margin-left 0.3s;
        }

        @media (max-width: 768px) {
          .dashboard-content {
            margin-left: 0;
          }
        }

        .btn-logout {
          background: linear-gradient(90deg, #dc3545, #ff6b6b);
          color: white;
          border: none;
          border-radius: 12px;
          transition: all 0.3s;
        }

        .btn-logout:hover {
          opacity: 0.9;
          box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
        }

        .text-gradient {
          background: linear-gradient(90deg, #007bff, #6610f2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}
