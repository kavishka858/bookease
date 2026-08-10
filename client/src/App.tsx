import { useEffect, useState } from 'react';
import { fetchBookings } from './services/api';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { BookingForm } from './components/BookingForm';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    !!localStorage.getItem('token')
  );
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [bookings, setBookings] = useState<any[]>([]);

  const loadBookings = () => {
    fetchBookings()
      .then((data) => setBookings(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadBookings();
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-5">
      {!isAuthenticated ? (
        isRegistering ? (
          <Register
            onRegisterSuccess={() => setIsAuthenticated(true)}
            switchToLogin={() => setIsRegistering(false)}
          />
        ) : (
          <Login
            onLoginSuccess={() => setIsAuthenticated(true)}
            switchToRegister={() => setIsRegistering(true)}
          />
        )
      ) : (
        <div className="w-full max-w-xl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-blue-500">BookEase Dashboard 🚀</h1>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm font-semibold transition-colors"
            >
              Logout
            </button>
          </div>

          <BookingForm onBookingCreated={loadBookings} />

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h2 className="text-xl font-semibold mb-4">Your Bookings</h2>
            {bookings.length === 0 ? (
              <p className="text-slate-400">No bookings available.</p>
            ) : (
              <ul className="space-y-2">
                {bookings.map((item) => (
                  <li key={item._id} className="bg-slate-900 p-3 rounded border border-slate-700 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="text-xs text-slate-400">{new Date(item.date).toLocaleDateString()}</p>
                    </div>
                    <span className="text-xs bg-blue-900/50 text-blue-300 border border-blue-700/50 px-2.5 py-1 rounded-full">
                      {item.status || 'pending'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;