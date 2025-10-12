import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import { Modal, Button, Form } from "react-bootstrap";

export default function User() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [showRemove, setShowRemove] = useState(false);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle Edit Submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/users/${selectedUser._id}`, selectedUser);
      setShowEdit(false);
      fetchUsers();
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  // Handle Remove
  const handleRemove = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${selectedUser._id}`);
      setShowRemove(false);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="user-content flex-grow-1 p-4">
        <h3 className="fw-bold mb-4 text-gradient">User Management</h3>

        <div className="row g-4">
          {users.map((u) => (
            <div className="col-12 col-md-6 col-lg-4" key={u._id}>
              <div className="card user-card shadow-sm border-2 rounded-4 p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="fw-bold mb-1">{u.name}</h5>
                    <p className="text-muted mb-1">{u.email}</p>
                    <span
                      className={`badge ${
                        u.status === "Active" ? "bg-success" : "bg-secondary"
                      }`}
                    >
                      {u.status}
                    </span>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-outline-primary rounded-pill"
                      onClick={() => {
                        setSelectedUser(u);
                        setShowEdit(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger rounded-pill"
                      onClick={() => {
                        setSelectedUser(u);
                        setShowRemove(true);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✏️ Edit Modal */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleEditSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={selectedUser?.name || ""}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, name: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={selectedUser?.status || "Offline"}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Offline">Offline</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEdit(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Changes
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* ⚠️ Remove Modal */}
      <Modal show={showRemove} onHide={() => setShowRemove(false)} centered>
        <Modal.Header closeButton className="bg-danger text-white">
          <Modal.Title>Confirm Removal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to remove{" "}
          <strong>{selectedUser?.name}</strong>?
          <p className="text-muted mt-2 mb-0">
            This action cannot be undone.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowRemove(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleRemove}>
            Remove
          </Button>
        </Modal.Footer>
      </Modal>

      <style>{`
        .user-content {
          margin-left: 250px;
          background: #f8f9fa;
          min-height: 100vh;
        }
        @media (max-width: 768px) {
          .user-content {
            margin-left: 0;
          }
        }
        .user-card {
          border-color: rgba(0, 123, 255, 0.25);
          transition: all 0.3s;
        }
        .user-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.08);
          border-color: rgba(0, 123, 255, 0.5);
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
