import React, { useEffect, useRef } from 'react';
import Footer from '../common/Footer';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = ({ scrollTarget }) => {
  const topRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
    const sectionRefs = {
      home: topRef,
      about: aboutRef,
      contact: contactRef,
    };
    const ref = sectionRefs[scrollTarget];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [scrollTarget]);

  return (
    <div className="font-sans text-gray-800 bg-gradient-to-br from-blue-50 via-yellow-50 to-pink-100 min-h-screen">
      {/* HERO SECTION */}
      <section ref={topRef} className="relative h-screen w-full flex items-center justify-center">
        {/* Background Image with Gradient Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center filter blur-sm scale-105"
          style={{ backgroundImage: 'url("https://www.adishankara.ac.in/images/placement/image3.jpg")' }}
        ></div>
        {/* Elegant Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-yellow-100/10 to-transparent"></div>
        {/* Overlay Content */}
        <div className="relative z-10 flex flex-col justify-center items-center text-white text-center px-4">
          <h1
            className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg"
            data-aos="fade-down"
          >
            <span className="block text-white mb-2" style={{fontSize:"3rem"}}>Welcome to</span>
            <span className="block text-yellow-400 mb-2" style={{fontSize:"5rem"}}>ASIET CONNECT</span>
          </h1>
          <p
            className="text-xl md:text-2xl mt-4 font-light mb-8"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Connecting students and faculty seamlessly.
          </p>
          <Link to="/login">
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              Login
            </button>
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        ref={aboutRef}
        className="min-h-screen bg-gray-100 flex items-center justify-center py-16 px-6"
        data-aos="fade-up"
      >
        <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-10 text-center border border-yellow-100">
          <h2 className="text-4xl font-semibold mb-8 text-yellow-500 flex items-center justify-center gap-2">
            <span>About Us</span>
            <svg className="w-8 h-8 text-yellow-400 inline-block" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"/></svg>
          </h2>
          <p className="text-lg leading-relaxed text-gray-700 text-justify mb-8">
            Welcome to <span className="font-bold text-yellow-500">Campus Events Hub</span> — your one-stop platform for all society events at ASIET!<br /><br />
            We are a team of passionate students participating in the <span className="font-bold text-blue-500">Code 4 Campus</span> initiative, aiming to bridge the gap between student communities and event updates.<br /><br />
            <span className="font-semibold text-pink-500">🎯 What We Do:</span><br />
            <ul className="list-disc list-inside text-left ml-4">
              <li>Aggregate all upcoming events from various societies</li>
              <li>Provide complete details including dates, venues, and registration links</li>
              <li>Offer a clean and user-friendly interface for both students and admins</li>
            </ul>
            <br />
            <span className="font-semibold text-blue-500">👥 For Students:</span> Easily explore, stay updated, and register for events in just a few clicks.<br /><br />
            <span className="font-semibold text-yellow-500">🔐 For Society Admins:</span> Log in securely to add, update, and manage your society’s events — including posters and important links.<br /><br />
            <span className="font-bold text-pink-500">🌐 Whether you’re looking to attend tech talks, workshops, hackathons, or networking events — Campus Events Hub keeps you informed and connected.</span>
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <div className="flex flex-col items-center">
              <span className="text-3xl">🎉</span>
              <span className="text-sm text-gray-600 mt-2">Events</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl">🛡️</span>
              <span className="text-sm text-gray-600 mt-2">Secure Login</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl">🤝</span>
              <span className="text-sm text-gray-600 mt-2">Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer contactRef={contactRef} />
    </div>
  );
};

export default Home;
