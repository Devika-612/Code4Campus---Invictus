import React, { useEffect, useState } from 'react';

const events = [
  // Example events; replace with your actual event data or fetch from API
  {
    title: 'Tech Symposium',
    description: 'A gathering of tech enthusiasts and professionals.',
    date: '2025-08-20',
    time: '10:00 AM',
    venue: 'Main Auditorium',
    fees: 'Free',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Robotics Workshop',
    description: 'Hands-on robotics workshop for all levels.',
    date: '2025-09-05',
    time: '2:00 PM',
    venue: 'Lab 3',
    fees: '$10',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  },
  // Add more events as needed
];

const IEEE = () => {
  // If you fetch events from API, use useEffect and useState here

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400 overflow-x-hidden">
      {/* Animated bubbles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-30 animate-float"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-400 rounded-full opacity-20 animate-float-reverse"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-blue-300 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-10 left-1/3 w-12 h-12 bg-blue-500 rounded-full opacity-20 animate-float-small"></div>

      {/* Heading */}
      <div className="h-16"></div>
      <h1 className="text-4xl font-extrabold text-center mb-10 text-blue-900 tracking-wide animated-gradient-text animate-fade-in-up drop-shadow-lg">
        IEEE Events
      </h1>

      {/* Events Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 w-full px-6 pb-16">
        {events.map((event, idx) => (
          <div key={idx} className="bg-white bg-opacity-80 backdrop-blur-lg p-6 rounded-2xl shadow-xl space-y-2 border border-blue-100 hover:scale-105 transition-all duration-300 animate-fade-in-up">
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
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px);}
          to { opacity: 1; transform: translateY(0);}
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

export default IEEE;