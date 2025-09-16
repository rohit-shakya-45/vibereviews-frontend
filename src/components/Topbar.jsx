export default function Topbar() {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">VibeReviews Dashboard</h1>
      <div className="flex space-x-4">
        <button className="px-3 py-1 bg-blue-600 text-white rounded">Login</button>
        <button className="px-3 py-1 bg-gray-200 rounded">Profile</button>
      </div>
    </div>
  );
}
