// src/pages/IEEE.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const IEEE = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);  // ✅ Required to track loading state
  const [error, setError] = useState('');        // ✅ Required to track any error

  useEffect(() => {
    const fetchIEEEEvents = async () => {
      try {
        const res = await axios.get('http://localhost:3004/api/events'); // ✅ Make sure backend runs here
        const ieeeEvents = res.data.filter(event =>
          (event.category || '').trim().toLowerCase() === 'ieee'
        );
        setEvents(ieeeEvents);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Failed to fetch IEEE events.');
      } finally {
        setLoading(false);
      }
    };

    fetchIEEEEvents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <br /><br /><br />
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-8">IEEE Events</h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-center text-red-600">{error}</p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-500">No IEEE events found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-2xl shadow-md overflow-hidden">
              <img
                src={event.image || 'https://via.placeholder.com/400x200?text=No+Image'}
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-2">
                <h2 className="text-xl font-semibold">{event.title}</h2>
                <p className="text-sm text-gray-600">{event.description}</p>
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Time:</strong> {event.time}</p>
                <p><strong>Venue:</strong> {event.venue}</p>
                <p><strong>Fees:</strong> {event.fees}</p>
                {event.registrationLink && (
                  <a
                    href={event.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm"
                  >
                    Register
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IEEE;
