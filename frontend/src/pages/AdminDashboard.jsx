import { useEffect, useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import {
  ShieldCheck,
  Users,
  User2,
  FolderKanban,
  Loader2,
  BarChart3,
  Clock,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PendingUsersTable from '../components/PendingUsersTable'
import AllUsersTable from '../components/AllUserTable'

const DashboardStatCard = ({ icon: Icon, title, value, colorClass }) => (
  <div className="flex items-center p-5 bg-gray-900 rounded-xl shadow-lg border border-gray-800 transition duration-300">
    <div className={`p-3 rounded-full ${colorClass} mr-4 bg-opacity-15`}>
      <Icon size={24} className={colorClass} />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-400">{title}</p>
      {/* Ensure value text is bright white */}
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  </div>
)
// ----------------------------------------

function AdminDashboard() {
  const { fetchPendingUsers, allUsers } = useContext(AuthContext)

  const [pendingUsers, setPendingUsers] = useState([])
  const [allUserList, setAllUserList] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('pending')

  const loadData = async () => {
    try {
      const [pendingRes, allRes] = await Promise.all([
        fetchPendingUsers(),
        allUsers(),
      ])

      setPendingUsers(pendingRes.data)
      setAllUserList(allRes.data)
    } catch (err) {
      console.error('Error loading users:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  if (loading)
    return (
      <div className="flex justify-center mt-20">
        <Loader2 className="animate-spin text-blue-500" size={40} />
      </div>
    )

  const totalUsers = allUserList.length
  const totalPending = pendingUsers.length
  const totalApproved = totalUsers - totalPending

  return (
    // Main container now has dark mode background
    <div className="p-4 md:p-10 mt-20 lg:p-16 min-h-screen bg-gray-950 transition duration-300">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-gray-800 gap-4 sm:gap-0">
        {/* Title */}
        <div className="flex items-center gap-4">
          <ShieldCheck size={36} className="text-blue-500" />
          <h1 className="text-3xl font-extrabold text-white">Admin Panel</h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-0">
          <Link
            to="/admin/flight-admin"
            className="px-5 py-2.5 flex items-center gap-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-lg shadow-lg transition duration-200 ease-in-out font-medium"
          >
            <FolderKanban size={18} />
            Manage Flights
          </Link>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <DashboardStatCard
          icon={User2}
          title="Total Users"
          value={totalUsers}
          colorClass="text-blue-500"
        />
        <DashboardStatCard
          icon={Clock}
          title="Pending Approvals"
          value={totalPending}
          colorClass="text-yellow-500"
        />
        <DashboardStatCard
          icon={BarChart3}
          title="Approved Users"
          value={totalApproved}
          colorClass="text-green-500"
        />
      </div>

      {/* TABS - Refined for Dark Mode and better responsiveness */}
      <div className="flex gap-1 mb-6 border-b border-gray-700 overflow-x-auto">
        <button
          className={`flex-shrink-0 px-4 py-3 font-semibold flex items-center gap-2 transition duration-200 ease-in-out border-b-2 ${
            activeTab === 'pending'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('pending')}
        >
          <Users size={18} />
          Pending Approvals ({totalPending})
        </button>

        <button
          className={`flex-shrink-0 px-4 py-3 font-semibold flex items-center gap-2 transition duration-200 ease-in-out border-b-2 ${
            activeTab === 'all'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('all')}
        >
          <User2 size={18} />
          All Users List ({totalUsers})
        </button>
      </div>

      {/* CONTENT */}
      {activeTab === 'pending' ? (
        <PendingUsersTable
          pendingUsers={pendingUsers}
          setPendingUsers={setPendingUsers}
          setAllUserList={setAllUserList}
        />
      ) : (
        <AllUsersTable allUserList={allUserList} />
      )}
    </div>
  )
}

export default AdminDashboard
