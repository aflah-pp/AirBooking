import { Mail, User2, Ban, Clock } from 'lucide-react'

function AllUsersTable({ allUserList }) {
  if (allUserList.length === 0) {
    return (
      // Dark Mode Empty State
      <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-gray-900 rounded-xl border border-gray-800 shadow-xl transition duration-300">
        <Ban size={60} className="text-red-500 mb-4" />
        <p className="text-xl font-semibold text-white">No Users Found</p>
        <p className="text-md text-gray-400 mt-1">
          The system has no registered users yet.
        </p>
      </div>
    )
  }

  return (
    // Dark Mode Table Container
    <div className="overflow-hidden shadow-2xl rounded-xl border border-gray-800 bg-gray-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-800">
          {/* Dark Mode Table Header */}
          <thead className="bg-gray-800">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase text-gray-400 tracking-wider">
                User Details
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase text-gray-400 tracking-wider">
                Email
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase text-gray-400 tracking-wider">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-800">
            {allUserList.map(user => (
              <tr
                key={user.id}
                className="hover:bg-gray-800 transition duration-150 ease-in-out"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <User2 className="text-indigo-500" size={20} />
                    {/* Username text color changed to white */}
                    <span className="font-semibold text-white">
                      {user.username}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-5 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-gray-500" />
                    {user.email}
                  </div>
                </td>

                <td className="px-6 py-5">
                  {user.is_approved ? (
                    // Dark Mode Approved Badge
                    <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-green-900 text-green-300 ring-1 ring-green-500/30">
                      Approved
                    </span>
                  ) : (
                    // Dark Mode Pending Badge
                    <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-yellow-900 text-yellow-300 ring-1 ring-yellow-500/30">
                      <Clock size={12} className="mr-1" />
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllUsersTable
