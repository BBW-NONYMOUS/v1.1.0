import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Modal, Button } from "react-bootstrap";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showModal, setShowModal] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      login(res.data.user);
      setShowModal(true);

      // Redirect after delay
      setTimeout(() => {
        setShowModal(false);
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center login-bg">
      <div className="login-card p-4 shadow-lg">
        <h3 className="text-center mb-3 fw-bold text-gradient">Welcome </h3>
        <p className="text-center text-muted mb-4">
        </p>
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3 rounded-pill py-2"
            name="email"
            placeholder="Email address"
            onChange={handleChange}
            required
          />
          <input
            className="form-control mb-4 rounded-pill py-2"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button className="btn btn-gradient w-100 mb-3 fw-semibold py-2 rounded-pill">
            Login
          </button>
          <p className="text-center mb-0">
            Don’t have an account?{" "}
            <a href="/signup" className="text-decoration-none fw-semibold text-gradient">
              Sign Up
            </a>
          </p>
        </form>

        {/* Enhanced Success Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          centered
          backdrop="static"
          dialogClassName="login-success-modal"
        >
          <Modal.Body className="text-center p-5">
            <div className="success-icon mb-3">🎉</div>
            <h4 className="fw-bold text-success">Login Successful!</h4>
            <p className="text-muted mb-4">
              Welcome back! Redirecting to your dashboard...
            </p>
            <Button
              variant="success"
              className="rounded-pill px-4 fw-semibold shadow-sm"
              onClick={() => {
                setShowModal(false);
                navigate("/dashboard");
              }}
            >
              Go Now
            </Button>
          </Modal.Body>
        </Modal>
      </div>

      {/* Styles */}
      <style>{`
        /* Background */
        .login-bg {
          background-size: cover;
        }

        /* Card */
        .login-card {
          width: 25rem;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border: 2px solid rgba(255, 255, 255, 0.25);
          border-radius: 1.5rem;
          transition: 0.4s ease;
        }

        .login-card:hover {
          box-shadow: 0 0 30px rgba(0, 123, 255, 0.25);
          transform: translateY(-4px);
        }

        /* Gradient Text */
        .text-gradient {
          background: linear-gradient(90deg, #00d4ff, #007bff, #6f42c1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Gradient Button */
        .btn-gradient {
          background: linear-gradient(90deg, #007bff, #00b4d8);
          border: none;
          color: white;
          transition: all 0.3s;
        }

        .btn-gradient:hover {
          background: linear-gradient(90deg, #00b4d8, #007bff);
          box-shadow: 0 0 12px rgba(0, 123, 255, 0.5);
          transform: translateY(-2px);
        }

        /* Modal Styling */
        .login-success-modal .modal-content {
          border-radius: 1rem;
          background: linear-gradient(145deg, #ffffff, #e8f3ff);
          border: none;
          box-shadow: 0 0 25px rgba(0, 0, 0, 0.1);
          animation: fadeInScale 0.4s ease;
        }

        .success-icon {
          font-size: 3rem;
          animation: bounce 1s infinite alternate;
        }

        @keyframes fadeInScale {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes bounce {
          0% { transform: translateY(0); }
          100% { transform: translateY(-8px); }
        }

        @media (max-width: 768px) {
          .login-card {
            width: 90%;
          }
        }
      `}</style>
    </div>
  );
}
