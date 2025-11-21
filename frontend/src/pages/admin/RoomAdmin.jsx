import React, { useEffect, useState } from 'react'
import api from '../../services/axios'
import { FiEdit, FiTrash2 } from 'react-icons/fi'

function RoomAdmin() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editRoom, setEditRoom] = useState(null)

  const defaultForm = {
    name: '',
    description: '',
    wifi: false,
    coffee: false,
    parking_space: false,
    food: false,
    gym: false,
    drinks: false,
    size: '',
    price: '',
    max_person: '',
    hotel: '', // store hotel id
    img: '',
    imgLg: '',
  }

  const [form, setForm] = useState(defaultForm)

  // Fetch rooms
  const fetchRooms = async () => {
    try {
      const res = await api.get('hotel/admin/rooms/')
      setRooms(res.data)
    } catch (err) {
      console.error("Couldn't fetch rooms:", err)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchRooms()
  }, [])

  // Open modal for add
  const openAddModal = () => {
    setEditRoom(null)
    setForm(defaultForm)
    setModalOpen(true)
  }

  // Open modal for edit
  const openEditModal = room => {
    setEditRoom(room.id)
    setForm({
      ...room,
      hotel: room.hotel?.id || '',
    })
    setModalOpen(true)
  }

  // Close modal
  const closeModal = () => {
    setModalOpen(false)
    setEditRoom(null)
    setForm(defaultForm)
  }

  // Submit form
  const handleSubmit = async e => {
    e.preventDefault()
    try {
      if (editRoom) {
        await api.put(`hotel/admin/rooms/${editRoom}/`, form)
      } else {
        await api.post('hotel/admin/rooms/', form)
      }
      closeModal()
      fetchRooms()
    } catch (err) {
      console.error(err)
      alert('Error saving room')
    }
  }

  // Delete room
  const deleteRoom = async id => {
    if (!confirm('Delete this room?')) return
    try {
      await api.delete(`hotel/admin/rooms/${id}/`)
      fetchRooms()
    } catch (err) {
      console.error(err)
    }
  }

  // Badge for boolean features
  const featureBadge = available => (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
        available ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-700'
      }`}
    >
      {available ? 'Yes' : 'No'}
    </span>
  )

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Room Admin</h1>
        <button
          onClick={openAddModal}
          className="mt-4 sm:mt-0 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition duration-200"
        >
          + Add Room
        </button>
      </div>

      {loading ? (
        <p>Loading rooms...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-md">
          <table className="w-full min-w-[900px] text-sm text-left">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Hotel</th>
                <th className="p-3">Size (sqft)</th>
                <th className="p-3">Price</th>
                <th className="p-3">Features</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(room => (
                <tr
                  key={room.id}
                  className="border-t border-gray-700 hover:bg-gray-800 transition duration-150"
                >
                  <td className="p-3">{room.id}</td>
                  <td className="p-3">{room.name}</td>
                  <td className="p-3">{room.hotel?.name || 'N/A'}</td>
                  <td className="p-3">{room.size}</td>
                  <td className="p-3">₹ {room.price}</td>
                  <td className="p-3 flex flex-wrap gap-1">
                    {featureBadge(room.wifi)}
                    {featureBadge(room.coffee)}
                    {featureBadge(room.parking_space)}
                    {featureBadge(room.food)}
                    {featureBadge(room.gym)}
                    {featureBadge(room.drinks)}
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => openEditModal(room)}
                      className="bg-yellow-500 text-black px-3 py-1 rounded-lg hover:scale-105 transform transition"
                    >
                      <FiEdit />
                    </button>
                    <button
                      onClick={() => deleteRoom(room.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-lg hover:scale-105 transform transition"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-start p-4 overflow-y-auto z-50">
          <div className="bg-gray-800 p-6 rounded-2xl w-full max-w-3xl shadow-xl mt-5 relative animate-fadeIn">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-300 hover:text-white transition"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">
              {editRoom ? 'Edit Room' : 'Add Room'}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                placeholder="Room Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500 text-white"
              />
              <input
                type="text"
                placeholder="Description"
                value={form.description}
                onChange={e =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500 text-white"
              />
              <input
                type="number"
                placeholder="Size (sqft)"
                value={form.size}
                onChange={e => setForm({ ...form, size: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500 text-white"
              />
              <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500 text-white"
              />
              <input
                type="number"
                placeholder="Max Persons"
                value={form.max_person}
                onChange={e => setForm({ ...form, max_person: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500 text-white"
              />
              <input
                type="text"
                placeholder="Hotel ID"
                value={form.hotel}
                onChange={e => setForm({ ...form, hotel: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500 text-white"
              />
              {/* Feature checkboxes */}
              {['wifi', 'coffee', 'parking_space', 'food', 'gym', 'drinks'].map(
                feature => (
                  <div key={feature} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={form[feature]}
                      onChange={e =>
                        setForm({ ...form, [feature]: e.target.checked })
                      }
                    />
                    <label className="capitalize text-white">
                      {feature.replace('_', ' ')}
                    </label>
                  </div>
                )
              )}
              <div className="col-span-1 md:col-span-2">
                <button className="bg-blue-500 hover:bg-blue-600 w-full py-3 rounded-lg text-white font-semibold mt-4 transition duration-200">
                  {editRoom ? 'Update Room' : 'Add Room'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default RoomAdmin
