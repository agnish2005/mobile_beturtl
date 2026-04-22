import React, { useState, useRef } from "react";
import {
  FaFilter,
  FaPlus,
  FaBars,
  FaEdit,
  FaBell,
  FaTrash,
} from "react-icons/fa";
import "./Watchlist.css";

const BITCOIN_ICON_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1280px-Bitcoin.svg.png";

const INITIAL_COINS = [
  { id: 1, symbol: "LTC", pair: "LTC/USDT Perpetual", price: 284.4, change: 284.4, pct: 2.5 },
  { id: 2, symbol: "XRP", pair: "XRP/USDT Perpetual", price: 284.4, change: 284.4, pct: 2.5 },
  { id: 3, symbol: "BCH", pair: "BCH/USDT Perpetual", price: 284.4, change: 284.4, pct: 2.5 },
  { id: 4, symbol: "LINK", pair: "LINK/USDT Perpetual", price: 284.4, change: 284.4, pct: 2.5 },
];

const TABS = ["Test", "Amit", "Sanket", "Trade"];
const SWIPE_THRESHOLD = 40;

// ─── Single swipeable row ────────────────────────────────────────────────────
function CoinRow({ coin, isOpen, onOpen, onClose, onDelete }) {
  const startXRef = useRef(null);
  const startYRef = useRef(null);
  const directionLocked = useRef(null);

  const handleTouchStart = (e) => {
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    directionLocked.current = null;
  };

  const handleTouchMove = (e) => {
    if (startXRef.current === null) return;
    const dx = e.touches[0].clientX - startXRef.current;
    const dy = e.touches[0].clientY - startYRef.current;

    if (!directionLocked.current) {
      if (Math.abs(dx) > Math.abs(dy) + 5) {
        directionLocked.current = "horizontal";
      } else {
        directionLocked.current = "vertical";
      }
    }

    // Block native scroll only when swiping sideways
    if (directionLocked.current === "horizontal") {
      e.preventDefault();
    }
  };

  const handleTouchEnd = (e) => {
    if (startXRef.current === null || directionLocked.current !== "horizontal") return;
    const dx = e.changedTouches[0].clientX - startXRef.current;
    if (dx < -SWIPE_THRESHOLD) {
      onOpen(coin.id);
    } else if (dx > SWIPE_THRESHOLD) {
      onClose();
    }
    startXRef.current = null;
    startYRef.current = null;
    directionLocked.current = null;
  };

  return (
    <div className="coin-row-wrapper">
      <div
        className={`coin-row ${isOpen ? "coin-row--open" : ""}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="coin-left">
          <div className="coin-icon">
            <img src={BITCOIN_ICON_URL} alt={coin.symbol} draggable={false} />
          </div>
          <div className="coin-info">
            <span className="coin-symbol">{coin.symbol}</span>
            <span className="coin-pair">{coin.pair}</span>
          </div>
        </div>
        <div className="coin-right">
          <span className="coin-price">{coin.price.toFixed(1)}</span>
          <span className="coin-change">
            +{coin.change.toFixed(1)}&nbsp;+{coin.pct.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className={`coin-actions ${isOpen ? "coin-actions--visible" : ""}`}>
        <button
          className="action-btn action-btn--edit"
          onTouchEnd={(e) => {
            e.stopPropagation();
            alert(`Edit ${coin.symbol}`);
            onClose();
          }}
        >
          <FaEdit className="action-icon" />
          <span>Edit</span>
        </button>
        <button
          className="action-btn action-btn--alert"
          onTouchEnd={(e) => {
            e.stopPropagation();
            alert(`Alert set for ${coin.symbol}`);
            onClose();
          }}
        >
          <FaBell className="action-icon" />
          <span>Alert</span>
        </button>
        <button
          className="action-btn action-btn--delete"
          onTouchEnd={(e) => {
            e.stopPropagation();
            onDelete(coin.id);
            onClose();
          }}
        >
          <FaTrash className="action-icon" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}

// ─── Main Watchlist Page ─────────────────────────────────────────────────────
export default function Watchlist() {
  const [activeTab, setActiveTab] = useState(null);
  const [coins, setCoins] = useState(INITIAL_COINS);
  const [openRowId, setOpenRowId] = useState(null);

  const handleOpen = (id) => setOpenRowId(id);
  const handleClose = () => setOpenRowId(null);
  const handleDelete = (id) =>
    setCoins((prev) => prev.filter((c) => c.id !== id));

  return (
    <div className="watchlist-page" onTouchEnd={handleClose}>
      {/* Header */}
      <div className="wl-header">
        <h1 className="wl-title">Watchlist</h1>
        <div className="wl-header-actions">
          <button className="icon-btn" aria-label="Filter">
            <FaFilter />
          </button>
          <button className="icon-btn" aria-label="Add">
            <FaPlus />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="wl-tabs">
        <button
          className={`wl-tab wl-tab--icon ${activeTab === null ? "wl-tab--active" : ""}`}
          onTouchEnd={(e) => {
            e.stopPropagation();
            setActiveTab(null);
          }}
          aria-label="All"
        >
          <FaBars />
        </button>
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`wl-tab ${activeTab === tab ? "wl-tab--active" : ""}`}
            onTouchEnd={(e) => {
              e.stopPropagation();
              setActiveTab(tab);
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Column labels */}
      <div className="wl-col-labels">
        <span>Symbol</span>
        <span>Live Price</span>
      </div>

      {/* List */}
      <div
        className="wl-list"
        onTouchEnd={(e) => e.stopPropagation()}
      >
        {coins.map((coin) => (
          <CoinRow
            key={coin.id}
            coin={coin}
            isOpen={openRowId === coin.id}
            onOpen={handleOpen}
            onClose={handleClose}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}