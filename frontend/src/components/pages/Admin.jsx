import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    fees: '',
    registrationLink: '',
    image: '',
    category: 'ieee',
  });

  const [events, setEvents] = useState([]);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const token = JSON.parse(localStorage.getItem('user'))?.token;

  // ✅ Add this missing handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:3004/api/events');
      setEvents(res.data.filter((e) => e.category.toLowerCase() === 'ieee'));
    } catch (err) {
      console.error('Error fetching events:', err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:3004/api/events/${editId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert('Event updated successfully');
      } else {
        await axios.post('http://localhost:3004/api/events', form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert('Event added successfully');
      }

      setForm({
        title: '',
        description: '',
        date: '',
        time: '',
        venue: '',
        fees: '',
        registrationLink: '',
        image: '',
        category: 'ieee',
      });
      setEditId(null);
      fetchEvents();
      navigate('/ieee');
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Action failed. Ensure you are logged in as IEEE admin.');
    }
  };

  const handleEdit = (event) => {
    setForm(event);
    setEditId(event._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await axios.delete(`http://localhost:3004/api/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Event deleted successfully');
      fetchEvents();
    } catch (err) {
      console.error('Deletion failed:', err);
      alert('Deletion failed');
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-start bg-gradient-to-br from-blue-100 via-blue-300 to-blue-500 overflow-x-hidden">
      {/* Animated bubbles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-30 animate-float"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-400 rounded-full opacity-20 animate-float-reverse"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-blue-300 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-10 left-1/3 w-12 h-12 bg-blue-500 rounded-full opacity-20 animate-float-small"></div>

      {/* Spacer after navbar */}
      <div className="h-16"></div>

      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-center mb-10 text-blue-900 tracking-wide animated-gradient-text animate-fade-in-up drop-shadow-lg">
        Admin Panel
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white bg-opacity-70 backdrop-blur-lg p-8 rounded-2xl shadow-2xl space-y-4 max-w-2xl mx-auto border border-blue-200 animate-fade-in"
      >
        {['title', 'description', 'date', 'time', 'venue', 'fees', 'registrationLink', 'image'].map((field) => (
          <input
            key={field}
            type="text"
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            className="w-full border border-blue-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 transition"
          />
        ))}

        <button
          type="submit"
          className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800 shadow font-semibold transition"
        >
          {editId ? 'Update Event' : 'Add Event'}
        </button>
      </form>

      {/* Events */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 w-full px-6">
        {events.map((event) => (
          <div key={event._id} className="bg-white bg-opacity-80 backdrop-blur-lg p-6 rounded-2xl shadow-xl space-y-2 border border-blue-100 hover:scale-105 transition-all duration-300 animate-fade-in-up">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-40 object-cover rounded-xl mb-2"
            />
            <h2 className="text-xl font-bold text-blue-800">{event.title}</h2>
            <p className="text-sm text-gray-700">{event.description}</p>
            <p className="text-sm text-blue-900">Date: <span className="font-semibold">{event.date}</span></p>
            <p className="text-sm text-blue-900">Time: <span className="font-semibold">{event.time}</span></p>
            <p className="text-sm text-blue-900">Venue: <span className="font-semibold">{event.venue}</span></p>
            <p className="text-sm text-blue-900">Fees: <span className="font-semibold">{event.fees}</span></p>
            <div className="flex gap-4 mt-2">
              <button
                onClick={() => handleEdit(event)}
                className="bg-blue-500 px-4 py-1 rounded text-white hover:bg-blue-700 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(event._id)}
                className="bg-red-500 px-4 py-1 rounded text-white hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Animations */}
      <style>{`
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-reverse {
          animation: floatReverse 7s ease-in-out infinite;
        }
        .animate-float-small {
          animation: floatSmall 5s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(0);}
          50% { transform: translateY(-30px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatReverse {
          0% { transform: translateY(0);}
          50% { transform: translateY(30px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatSmall {
          0% { transform: translateY(0);}
          50% { transform: translateY(-15px);}
          100% { transform: translateY(0);}
        }
        .animate-fade-in-up {
          animation: fadeInUp 1.2s cubic-bezier(.4,0,.2,1);
        }
        .animate-fade-in {
          animation: fadeIn 1.2s cubic-bezier(.4,0,.2,1);
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px);}
          to { opacity: 1; transform: translateY(0);}
        }
        @keyframes fadeIn {
          from { opacity: 0;}
          to { opacity: 1;}
        }
        .animated-gradient-text {
          background: linear-gradient(90deg, #2563eb, #3b82f6, #1e3a8a, #60a5fa);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 6s linear infinite;
        }
        @keyframes shimmer {
          0% {background-position:0% 50%;}
          50% {background-position:100% 50%;}
          100% {background-position:0% 50%;}
        }
      `}</style>
    </div>
  );
};

export default Admin;
