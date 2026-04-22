import React from "react";
import "./TopNavbar.css";

const TopNavbar = () => {
  return (
    <nav className="topnav">
      <div className="topnav__logo">
        <span className="topnav__logo-b">b</span>
        <span className="topnav__logo-t">t</span>
      </div>

      <div className="topnav__search">
        <svg
          className="topnav__search-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          className="topnav__search-input"
          type="text"
          placeholder="Search..."
        />
      </div>

      <div className="topnav__actions">
        <button className="topnav__action-btn">
          <svg
            className="topnav__icon topnav__icon--sparkle"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2 L13.5 9.5 L21 11 L13.5 12.5 L12 20 L10.5 12.5 L3 11 L10.5 9.5 Z" />
            <path d="M19 2 L19.7 4.3 L22 5 L19.7 5.7 L19 8 L18.3 5.7 L16 5 L18.3 4.3 Z" />
          </svg>
        </button>

        <button className="topnav__action-btn">
          <svg
            className="topnav__icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>

        <button className="topnav__action-btn topnav__action-btn--avatar">
          <span className="topnav__avatar-text">ss</span>
        </button>
      </div>
    </nav>
  );
};

export default TopNavbar;