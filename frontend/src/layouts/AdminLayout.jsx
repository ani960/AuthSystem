export default function AdminLayout({ children }) {
    return (
      <div className="flex h-screen">
        <div className="w-64 bg-gray-900 text-white p-4">
          <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
          <ul>
            <li className="mb-3">Dashboard</li>
            <li>Users</li>
          </ul>
        </div>
  
        <div className="flex-1 bg-gray-100 p-6">{children}</div>
      </div>
    );
  }