import UserLayout from "../../layouts/UserLayout";

export default function UserDashboard() {
  return (
    <UserLayout>
      <h1 className="text-3xl font-bold">User Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Welcome! This is your user panel.
      </p>
    </UserLayout>
  );
}