export default function Referrals() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Referrals</h2>
      <p className="mt-2 text-gray-600">Track your referral campaigns here.</p>

      <div className="bg-white shadow rounded-lg p-4 mt-6">
        <h3 className="text-lg font-semibold mb-4">Active Referrals</h3>
        <ul className="list-disc list-inside text-gray-700">
          <li>Campaign 1 - 10 Signups</li>
          <li>Campaign 2 - 25 Signups</li>
          <li>Campaign 3 - 7 Signups</li>
        </ul>
      </div>
    </div>
  );
}
