import {
  Mail,
  User2,
  Clock,
  CheckCircle,
  XCircle,
  ShieldCheck,
} from 'lucide-react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function PendingUsersTable({ pendingUsers, setPendingUsers, setAllUserList }) {
  const { approveUserRequest, rejectUserRequest, allUsers } =
    useContext(AuthContext)

  const handleAction = async (id, action) => {
    if (action === 'approve') {
      await approveUserRequest(id)
    } else {
      await rejectUserRequest(id)
    }

    setPendingUsers(prev => prev.filter(u => u.id !== id))

    const allRes = await allUsers()
    setAllUserList(allRes.data)
  }

  if (pendingUsers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-gray-900 rounded-xl border border-gray-800 shadow-xl transition duration-300">
        <ShieldCheck size={60} className="text-green-500 mb-4" />
        <p className="text-xl font-semibold text-white">No Pending Approvals</p>
        <p className="text-md text-gray-400 mt-1">
          All user requests have been sorted. Great job! 🎉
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
              {/* Responsive: Email column hidden on small screens */}
              <th className="px-6 py-4 text-left text-sm font-bold uppercase text-gray-400 tracking-wider hidden sm:table-cell">
                Email
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold uppercase text-gray-400 tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-right text-sm font-bold uppercase text-gray-400 tracking-wider">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-800">
            {pendingUsers.map(user => (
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

                <td className="px-6 py-5 text-gray-400 hidden sm:table-cell">
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-gray-500" />
                    {user.email}
                  </div>
                </td>

                <td className="px-6 py-5">
                  <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-yellow-900 text-yellow-300 ring-1 ring-yellow-500/30">
                    <Clock size={12} className="mr-1" />
                    Pending
                  </span>
                </td>

                <td className="px-6 py-5 flex justify-end gap-3">
                  <button
                    onClick={() => handleAction(user.id, 'approve')}
                    className="px-4 py-2 flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white rounded-lg shadow-md transition duration-200 ease-in-out text-sm font-medium"
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>

                  <button
                    onClick={() => handleAction(user.id, 'reject')}
                    className="px-4 py-2 flex items-center gap-2 border border-red-600 text-red-500 hover:bg-red-900/40 transition duration-200 ease-in-out rounded-lg text-sm font-medium"
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PendingUsersTable
