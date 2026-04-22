import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./BottomBar.css";

const Bottombar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState("home");

  // Sync active tab with current route
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("/dashboard/home")) setActive("home");
    else if (path.includes("/dashboard/watchlist")) setActive("watchlist");
    else if (path.includes("/dashboard/trading")) setActive("trading");
    else if (path.includes("/dashboard/marketplace")) setActive("marketplace");
    else if (path.includes("/dashboard/more")) setActive("more");
  }, [location]);

  const tabs = [
    {
      id: "home",
      label: "Home",
      path: "/dashboard/home",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: "watchlist",
      label: "Watchlist",
      path: "/dashboard/watchlist",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M17 3H7C5.9 3 5 3.9 5 5V21L12 18L19 21V5C19 3.9 18.1 3 17 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "trading",
      label: "Trading",
      path: "/dashboard/trading",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M3 17H7L10 13L14 15L17 10L21 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      id: "marketplace",
      label: "Marketplace",
      path: "/dashboard/marketplace",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="6" width="18" height="15" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M16 6V5C16 3.34 14.66 2 13 2H11C9.34 2 8 3.34 8 5V6" stroke="currentColor" strokeWidth="2" />
          <line x1="12" y1="11" x2="12" y2="16" stroke="currentColor" strokeWidth="2" />
          <line x1="9" y1="13.5" x2="15" y2="13.5" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      id: "more",
      label: "More",
      path: "/dashboard/more",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <line x1="4" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="4" y1="17" x2="20" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  const handleTabClick = (tab) => {
    setActive(tab.id);
    navigate(tab.path);
  };

  return (
    <div className="bottom-bar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`bottom-tab ${active === tab.id ? "active" : ""}`}
          onClick={() => handleTabClick(tab)}
        >
          <span className="tab-icon">{tab.icon}</span>
          <span className="tab-label">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Bottombar;