import React, { useEffect, useState } from 'react'
import api from '../../services/axios'
import { FiEdit, FiTrash2 } from 'react-icons/fi'

const STATUS_CHOICES = [
  { value: 'canceled', label: 'Canceled' },
  { value: 'delayed', label: 'Delayed' },
  { value: 'unknown', label: 'Unknown' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'on_time', label: 'On Time' },
]

const STOP_CHOICES = [
  { value: 0, label: 'Direct' },
  { value: 1, label: '1 Stop' },
  { value: 2, label: '2 Stops' },
  { value: 3, label: '3 Stops' },
  { value: 4, label: 'More than 3' },
]

function FlightAdmin() {
  const [flights, setFlights] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState(null)

  const defaultForm = {
    airline: '',
    flight_no: '',
    depart_time: '',
    arrival_time: '',
    depart_city: '',
    arrival_city: '',
    duration: '',
    depart_date: '',
    arrive_date: '',
    stops: 0,
    status: 'scheduled',
    arrive_next_day: false,
    price: '',
  }

  const [form, setForm] = useState(defaultForm)

  const fetchFlights = async () => {
    try {
      const res = await api.get('flights/all/')
      setFlights(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchFlights()
  }, [])

  const openAddModal = () => {
    setEditId(null)
    setForm(defaultForm)
    setModalOpen(true)
  }

  const openEdit = flight => {
    setEditId(flight.id)
    setForm(flight)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditId(null)
    setForm(defaultForm)
  }

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      if (editId) await api.put(`flights/update/${editId}/`, form)
      else await api.post('flights/add/', form)
      fetchFlights()
      closeModal()
    } catch (err) {
      console.error(err)
    }
  }

  const deleteFlight = async id => {
    if (!confirm('Are you sure you want to delete this flight?')) return
    await api.delete(`flights/delete/${id}/`)
    fetchFlights()
  }

  // Inline updates for status and stops
  const updateField = async (id, field, value) => {
    try {
      await api.put(`flights/update/${id}/`, { [field]: value })
      fetchFlights()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="p-6 bg-gray-900 min-h-screen mt-20 text-white">
      <div className="flex flex-col sm:flex-row sm:justify-between mb-6 items-start sm:items-center">
        <h1 className="text-3xl font-bold mb-4 sm:mb-0">
          Flight Admin Dashboard
        </h1>
        <button
          onClick={openAddModal}
          className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg font-semibold transition duration-200"
        >
          + Add Flight
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-md">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="p-3">Airline</th>
              <th className="p-3">Route</th>
              <th className="p-3">Departure</th>
              <th className="p-3">Arrival</th>
              <th className="p-3">Status</th>
              <th className="p-3">Price</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {flights.map(f => (
              <tr
                key={f.id}
                className="border-t border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="p-3 font-semibold">{f.airline}</td>
                <td className="p-3">
                  {f.depart_city} → {f.arrival_city}
                </td>
                <td className="p-3">
                  {f.depart_date} {f.depart_time}
                </td>
                <td className="p-3">
                  {f.arrive_date} {f.arrival_time}
                </td>

                {/* Status Dropdown */}
                <td className="p-3">
                  <select
                    value={f.status}
                    onChange={e => updateField(f.id, 'status', e.target.value)}
                    className="bg-gray-700 px-2 py-1 rounded text-white focus:ring-1 focus:ring-blue-500"
                  >
                    {STATUS_CHOICES.map(opt => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </td>

                <td className="p-3 font-semibold">₹ {f.price}</td>
                <td className="p-3 flex space-x-2">
                  <button
                    onClick={() => openEdit(f)}
                    className="bg-yellow-500 px-3 py-1 rounded-lg text-black hover:scale-105 transform transition"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => deleteFlight(f.id)}
                    className="bg-red-600 px-3 py-1 rounded-lg hover:scale-105 transform transition"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
              {editId ? `Edit Flight: ${form.airline}` : 'Add New Flight'}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <label>Airline</label>
              <input
                type="text"
                value={form.airline}
                onChange={e => setForm({ ...form, airline: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Flight Number</label>
              <input
                type="text"
                value={form.flight_no}
                onChange={e => setForm({ ...form, flight_no: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Departure City</label>
              <input
                type="text"
                value={form.depart_city}
                onChange={e =>
                  setForm({ ...form, depart_city: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Arrival City</label>
              <input
                type="text"
                value={form.arrival_city}
                onChange={e =>
                  setForm({ ...form, arrival_city: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Departure Date</label>
              <input
                type="date"
                value={form.depart_date}
                onChange={e =>
                  setForm({ ...form, depart_date: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Arrival Date</label>
              <input
                type="date"
                value={form.arrive_date}
                onChange={e =>
                  setForm({ ...form, arrive_date: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Departure Time</label>
              <input
                type="time"
                value={form.depart_time}
                onChange={e =>
                  setForm({ ...form, depart_time: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Arrival Time</label>
              <input
                type="time"
                value={form.arrival_time}
                onChange={e =>
                  setForm({ ...form, arrival_time: e.target.value })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Duration</label>
              <input
                type="text"
                value={form.duration}
                onChange={e => setForm({ ...form, duration: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />

              <label>Stops</label>
              <select
                value={form.stops}
                onChange={e =>
                  setForm({ ...form, stops: parseInt(e.target.value) })
                }
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              >
                {STOP_CHOICES.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <label>Status</label>
              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              >
                {STATUS_CHOICES.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <label>Price</label>
              <input
                type="number"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
                className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  checked={form.arrive_next_day}
                  onChange={e =>
                    setForm({ ...form, arrive_next_day: e.target.checked })
                  }
                />
                <label>Arrive Next Day</label>
              </div>

              <div className="col-span-1 md:col-span-2">
                <button className="bg-blue-500 hover:bg-blue-600 w-full py-3 rounded-lg text-white font-semibold mt-4 transition duration-200">
                  {editId ? 'Update Flight' : 'Add Flight'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default FlightAdmin
