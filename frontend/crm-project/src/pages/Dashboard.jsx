import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    api.get("/customers")
      .then(res => setCount(res.data.length))
      .catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-sm text-gray-500">Total Customers</h3>
          <p className="text-3xl font-bold">{count}</p>
          <Link
            to="/customers"
            className="inline-block mt-2 text-blue-600"
          >
            View Customers →
          </Link>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-sm text-gray-500">Quick Action</h3>
          <Link
            to="/customers/add"
            className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Customer
          </Link>
        </div>
      </div>
    </div>
  );
}
