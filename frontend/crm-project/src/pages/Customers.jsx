import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      alert("Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const deleteCustomer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    await api.delete(`/customers/${id}`);
    setCustomers(customers.filter(c => c._id !== id));
  };

  if (loading) return <div className="text-center">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Customers</h2>
        <Link to="/customers/add" className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add Customer
        </Link>
      </div>

      {customers.length === 0 ? (
        <div className="bg-white p-6 rounded shadow">No customers found.</div>
      ) : (
        <div className="grid gap-4">
          {customers.map(c => (
            <div key={c._id} className="bg-white p-4 rounded shadow flex justify-between">
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-gray-600">{c.email}</p>
                <p className="text-sm text-gray-600">{c.phone}</p>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/customers/edit/${c._id}`}
                  className="bg-yellow-400 px-3 py-1 rounded text-sm"
                >
                  Edit
                </Link>
                <button
                  onClick={() => deleteCustomer(c._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
