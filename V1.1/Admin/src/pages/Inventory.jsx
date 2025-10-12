import Sidebar from "../components/Sidebar";

export default function Inventory() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="p-4 flex-grow-1 dashboard-content">
        <h3 className="fw-bold text-primary">Inventory</h3>
        <p>Manage your product and stock levels here.</p>
      </div>
    </div>
  );
}
