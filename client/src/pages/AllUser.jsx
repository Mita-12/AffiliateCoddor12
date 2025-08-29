import { useState } from "react";

export default function AllUsers() {
  const [role, setRole] = useState("all"); // all | buyer | seller
  const [openDropdown, setOpenDropdown] = useState(false);

  // Buyer data
  const buyers = [
    { username: "JohnDoe", role: "Buyer", purchases: 15, earning: "$200" },
    { username: "Alice", role: "Buyer", purchases: 8, earning: "$120" },
  ];

  // Seller data
  const sellers = [
    { username: "Mike", role: "Seller", subscription: "Monthly", earning: "$500" },
    { username: "Sara", role: "Seller", subscription: "Trusted", earning: "$900" },
  ];

  // Merge buyers + sellers
  const allUsers = [
    ...buyers.map((b) => ({
      username: b.username,
      role: b.role,
      purchases: b.purchases,
      subscription: "-",
      earning: b.earning,
    })),
    ...sellers.map((s) => ({
      username: s.username,
      role: s.role,
      purchases: "-",
      subscription: s.subscription,
      earning: s.earning,
    })),
  ];

  // Filter users
  const filteredUsers =
    role === "buyer"
      ? allUsers.filter((u) => u.role === "Buyer")
      : role === "seller"
      ? allUsers.filter((u) => u.role === "Seller")
      : allUsers;

  return (
    <div className="min-h-screen bg-gray-100 p-8 ml-55">
      <h1 className="text-2xl font-bold mb-6">All Users</h1>

      {/* Search + Buttons */}
      <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-3 md:space-y-0 mb-6">
        {/* Search bar */}
        <input
          type="text"
          placeholder="Search users..."
          className="w-full md:w-1/3 px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500"
        />

        {/* All Users button */}
        <button
          onClick={() => {
            setRole("all");
            setOpenDropdown(false);
          }}
          className={`px-4 py-2 rounded-md text-white ${
            role === "all" ? "bg-blue-700" : "bg-blue-600 hover:bg-blue-500"
          }`}
        >
          All Users
        </button>

        {/* Role dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpenDropdown(!openDropdown)}
            className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600"
          >
            Role
          </button>
          {openDropdown && (
            <div className="absolute bg-white shadow-md rounded-md mt-2 w-40 z-10">
              <button
                onClick={() => {
                  setRole("buyer");
                  setOpenDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Buyer User
              </button>
              <button
                onClick={() => {
                  setRole("seller");
                  setOpenDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Seller User
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Unified Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-left border-collapse">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Total Purchases</th>
              <th className="px-6 py-3">Subscription</th>
              <th className="px-6 py-3">Earning</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">{u.username}</td>
                <td className="px-6 py-3">{u.role}</td>
                <td className="px-6 py-3">{u.purchases}</td>
                <td className="px-6 py-3">{u.subscription}</td>
                <td className="px-6 py-3">{u.earning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
