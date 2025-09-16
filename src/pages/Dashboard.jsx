import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { name: "Mon", reviews: 5 },
  { name: "Tue", reviews: 8 },
  { name: "Wed", reviews: 12 },
  { name: "Thu", reviews: 6 },
  { name: "Fri", reviews: 15 },
];

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p className="mt-2 text-gray-600">Quick overview of your store activity.</p>

      {/* 📊 Chart */}
      <div className="bg-white shadow rounded-lg p-4 mt-6">
        <h3 className="text-lg font-semibold mb-4">Reviews Collected (Weekly)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="reviews" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 📋 Table */}
      <div className="bg-white shadow rounded-lg p-4 mt-6">
        <h3 className="text-lg font-semibold mb-4">Latest Reviews</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="p-2">Customer</th>
              <th className="p-2">Product</th>
              <th className="p-2">Rating</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="p-2">John Doe</td>
              <td className="p-2">Star Map</td>
              <td className="p-2">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr className="border-b hover:bg-gray-50">
              <td className="p-2">Sarah K</td>
              <td className="p-2">Wall Art</td>
              <td className="p-2">⭐⭐⭐⭐</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="p-2">David R</td>
              <td className="p-2">Custom Frame</td>
              <td className="p-2">⭐⭐⭐⭐⭐</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
