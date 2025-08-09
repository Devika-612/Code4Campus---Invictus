// src/components/common/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = ({ contactRef }) => (
  <footer
    ref={contactRef}
    className="footer-animated-gradient w-full py-8 px-4 mt-0 border-t border-blue-800 shadow-inner"
    data-aos="fade-up"
    data-aos-duration="1200"
  >
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="text-center md:text-left">
        <h3 className="text-xl font-bold text-blue-900 mb-2">ASIET CONNECT</h3>
        <p className="text-blue-900 text-sm">
          &copy; {new Date().getFullYear()} Campus Events Hub. All rights reserved.
        </p>
      </div>
      <div className="flex gap-4">
        <a
          href="mailto:info@asietconnect.com"
          className="text-blue-900 hover:text-yellow-500 transition-colors"
          title="Email"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M16 12l-4-4-4 4m8 0v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6m16-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v4" />
          </svg>
        </a>
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-900 hover:text-yellow-500 transition-colors"
          title="Instagram"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17" cy="7" r="1" />
          </svg>
        </a>
        <a
          href="https://facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-900 hover:text-yellow-500 transition-colors"
          title="Facebook"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 2h-3a4 4 0 00-4 4v3H7v4h4v8h4v-8h3l1-4h-4V6a1 1 0 011-1h3z" />
          </svg>
        </a>
      </div>
    </div>
    <div className="mt-6 text-center text-xs text-blue-900 italic tracking-wide">
      Crafted with dedication by the Campus Events Hub Team
    </div>
  </footer>
);

export default Footer;
