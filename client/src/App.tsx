import { useEffect, useState } from 'react';
import { fetchBookings } from './services/api';

interface Booking {
  _id: string;
  title: string;
  date: string;
}

function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    fetchBookings()
      .then((data) => setBookings(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-5">
      <h1 className="text-4xl font-bold text-blue-500 mb-4">
        BookEase Dashboard 🚀
      </h1>
      <div className="bg-slate-800 p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-3">Bookings List</h2>
        {bookings.length === 0 ? (
          <p className="text-gray-400">No bookings available right now.</p>
        ) : (
          <ul>
            {bookings.map((booking) => (
              <li key={booking._id} className="border-b border-gray-700 py-2">
                {booking.title} - {new Date(booking.date).toLocaleDateString()}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;