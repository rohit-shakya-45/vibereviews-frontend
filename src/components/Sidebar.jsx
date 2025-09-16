import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen">
      <h2 className="p-4 font-bold text-xl">VibeReviews</h2>
      <ul>
        <li className="p-2 hover:bg-gray-700">
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li className="p-2 hover:bg-gray-700">
          <Link to="/reviews">Reviews</Link>
        </li>
        <li className="p-2 hover:bg-gray-700">
          <Link to="/referrals">Referrals</Link>
        </li>
        <li className="p-2 hover:bg-gray-700">
          <Link to="/upsells">Upsells</Link>
        </li>
        <li className="p-2 hover:bg-gray-700">
          <Link to="/settings">Settings</Link>
        </li>
      </ul>
    </div>
  );
}
