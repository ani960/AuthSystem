import { useEffect, useState } from "react";
import API from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  async function fetchUsers() {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch users");
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const totalUsers = users.length;
  const adminCount = users.filter(u => u.role === "Admin").length;
  const activeUsers = users.length;

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2>Total Users</h2>
          <p>{totalUsers}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2>Active Users</h2>
          <p>{activeUsers}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2>Admins</h2>
          <p>{adminCount}</p>
        </div>
      </div>
    </AdminLayout>
  );
}