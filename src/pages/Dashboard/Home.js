import React, { useState, useRef } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import "./Home.css";

// Import components
import MarketSection from "./components/MarketSection";
import MiniCardsRow from "./components/MiniCardsRow";
import StrategySection from "./components/StrategySection";
import TutorialsSection from "./components/TutorialsSection";

// ── Replace these imports with your actual image paths ──
import exchangeIcon from "../../assets/exchange.png";
import portfolioIcon from "../../assets/portfolioIcon.png";
import alertIcon from "../../assets/alert.png";
import walletIcon from "../../assets/wallet.png";
import watchlistIcon from "../../assets/watchlist.png";
import depositIcon from "../../assets/deposit0104.png";
import withdrawIcon from "../../assets/withdraw0104.png";
import balanceImg from "../../assets/balance.webp";
import portImg from "../../assets/port.webp";
// ---------------------------------------------------------

const tickerItems = [
  { label: "S&P 500 Index", value: "6,572.7", change: "+0.74%", point: "48.50", up: true },
  { label: "BTC / USD", value: "84,210.3", change: "+1.23%", point: "1,021", up: true },
  { label: "NASDAQ", value: "19,430.2", change: "+0.52%", point: "101.6", up: true },
  { label: "Gold (XAU)", value: "3,325.8", change: "-0.18%", point: "6.10", up: false },
  { label: "EUR / USD", value: "1.0841", change: "+0.11%", point: "0.002", up: true },
  { label: "ETH / USD", value: "1,612.4", change: "+2.05%", point: "32.50", up: true },
  { label: "Crude Oil (WTI)", value: "84.72", change: "-0.34%", point: "0.29", up: false },
];

const quickActions = [
  { label: "Exchange", icon: exchangeIcon },
  { label: "Portfolio", icon: portfolioIcon },
  { label: "Alert", icon: alertIcon },
  { label: "Wallet", icon: walletIcon },
  { label: "Watchlist", icon: watchlistIcon },
];

// ✅ 3 slides, each containing exactly 2 cards
const cardSlides = [
  [
    { title: "Total Balance", sub: "Choose top leading broker", btn: "Start", img: balanceImg },
    { title: "Portfolio", sub: "Choose top leading broker", btn: "Open", img: portImg },
  ],
  [
    { title: "Deposit Funds", sub: "Add money to your account", btn: "Deposit", img: balanceImg },
    { title: "Withdraw", sub: "Transfer to your bank", btn: "Withdraw", img: portImg },
  ],
  [
    { title: "Strategies", sub: "Automate your trading", btn: "Explore", img: balanceImg },
    { title: "Alert Centre", sub: "Never miss a market move", btn: "Set Up", img: portImg },
  ],
];

// ── Market Data ──
const marketData = {
  Gainers: [
    { symbol: "BTUSDT", pair: "BTC/USDT Perpetual", price: "84,210.3", change: "+1,021.4", pct: "+1.23%", up: true },
    { symbol: "ETH", pair: "ETH/USDT Perpetual", price: "1,612.4", change: "+32.50", pct: "+2.05%", up: true },
    { symbol: "BNB", pair: "BNB/USDT Perpetual", price: "598.3", change: "+12.10", pct: "+2.06%", up: true },
    { symbol: "SOL", pair: "SOL/USDT Perpetual", price: "148.7", change: "+5.30", pct: "+3.69%", up: true },
    { symbol: "AVAX", pair: "AVAX/USDT Perpetual", price: "32.45", change: "+1.80", pct: "+5.87%", up: true },
  ],
  Losers: [
    { symbol: "BTUSDT", pair: "BTC/USDT Perpetual", price: "284.4", change: "+284.4", pct: "+2.5%", up: true },
    { symbol: "LTC", pair: "LTC/USDT Perpetual", price: "284.4", change: "+284.4", pct: "+2.5%", up: true },
    { symbol: "XRP", pair: "XRP/USDT Perpetual", price: "284.4", change: "+284.4", pct: "+2.5%", up: true },
    { symbol: "BCH", pair: "BCH/USDT Perpetual", price: "284.4", change: "+284.4", pct: "+2.5%", up: true },
    { symbol: "LINK", pair: "LINK/USDT Perpetual", price: "284.4", change: "+284.4", pct: "+2.5%", up: true },
  ],
  Movers: [
    { symbol: "DOGE", pair: "DOGE/USDT Perpetual", price: "0.1425", change: "-0.0080", pct: "-5.32%", up: false },
    { symbol: "ADA", pair: "ADA/USDT Perpetual", price: "0.4821", change: "+0.0310", pct: "+6.87%", up: true },
    { symbol: "DOT", pair: "DOT/USDT Perpetual", price: "6.320", change: "-0.410", pct: "-6.10%", up: false },
    { symbol: "MATIC", pair: "MATIC/USDT Perpetual", price: "0.5923", change: "+0.0581", pct: "+10.9%", up: true },
    { symbol: "ATOM", pair: "ATOM/USDT Perpetual", price: "7.840", change: "-0.620", pct: "-7.34%", up: false },
  ],
};

// Alert card slides
const alertSlides = [
  { pair: "BTC/USDT", msg: "Price Alert: BTC drops below 82,000", cond: "Condition: RSI < 30" },
  { pair: "ETH/USDT", msg: "Price Alert: ETH breaks above 1,650", cond: "Condition: MA > 200" },
  { pair: "SOL/USDT", msg: "Price Alert: SOL hits resistance 155", cond: "Condition: Volume Spike" },
  { pair: "BNB/USDT", msg: "Price Alert: BNB above 610", cond: "Condition: RSI > 70" },
];

const BITCOIN_ICON_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1280px-Bitcoin.svg.png";

// ── Own House Strategies ──
const strategySlides = [
  {
    name: "Growth Alpha Strategy",
    badge: "Hot",
    tags: ["Intraday", "Volatile", "Bullish"],
    desc: "A balanced approach focusing on high-growth tech stocks with risk management through diversification across multiple sectors.",
    stats: [
      { label: "6M RETURN", value: "+12.4%", up: true },
      { label: "1Y RETURN", value: "+22.4%", up: true },
      { label: "APR", value: "+2.4%", up: true },
      { label: "SHARPE RATIO", value: "+12.4%", up: true },
      { label: "MAX DRAWDOWN", value: "-22.4%", up: false },
    ],
  },
  {
    name: "Momentum Surge",
    badge: "New",
    tags: ["Swing", "Trending", "Bearish"],
    desc: "Captures short-term momentum across top-performing assets using adaptive entry and exit signals.",
    stats: [
      { label: "6M RETURN", value: "+9.1%", up: true },
      { label: "1Y RETURN", value: "+18.3%", up: true },
      { label: "APR", value: "+1.8%", up: true },
      { label: "SHARPE RATIO", value: "+10.2%", up: true },
      { label: "MAX DRAWDOWN", value: "-15.7%", up: false },
    ],
  },
  {
    name: "Stable Yield Pro",
    badge: null,
    tags: ["Long-term", "Low Risk", "Neutral"],
    desc: "Conservative strategy focused on stable yield generation with minimal drawdown through diversified instruments.",
    stats: [
      { label: "6M RETURN", value: "+5.3%", up: true },
      { label: "1Y RETURN", value: "+11.0%", up: true },
      { label: "APR", value: "+1.1%", up: true },
      { label: "SHARPE RATIO", value: "+8.6%", up: true },
      { label: "MAX DRAWDOWN", value: "-8.2%", up: false },
    ],
  },
];

// ── Tutorials ──
const tutorialCards = [
  {
    videoId: "e-QmGJU1XYc",
    duration: "8:42",
    title: "Getting Started with Beturtl",
    desc: "A complete walkthrough of the platform — from account setup to your first depl...",
    author: "Beturtl Team",
    date: "Jan 2025",
  },
  {
    videoId: "e-QmGJU1XYc",
    duration: "8:42",
    title: "Getting Started with Beturtl",
    desc: "A complete walkthrough of the platform — from account setup to your first depl...",
    author: "Beturtl Team",
    date: "Jan 2025",
  },
  {
    videoId: "e-QmGJU1XYc",
    duration: "8:42",
    title: "Getting Started with Beturtl",
    desc: "A complete walkthrough of the platform — from account setup to your first depl...",
    author: "Beturtl Team",
    date: "Jan 2025",
  },
];

const Home = () => {
  const marqueeItems = [...tickerItems, ...tickerItems];
  const [activeSlide, setActiveSlide] = useState(0);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(null);
  const sliderRef = useRef(null);

  const goToSlide = (idx) =>
    setActiveSlide(Math.max(0, Math.min(idx, cardSlides.length - 1)));

  // Main slider – touch
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40)
      dx < 0 ? goToSlide(activeSlide + 1) : goToSlide(activeSlide - 1);
    touchStartX.current = null;
  };

  // Main slider – mouse drag
  const onMouseDown = (e) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    if (sliderRef.current) sliderRef.current.style.cursor = "grabbing";
  };
  const onMouseUp = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 40)
      dx < 0 ? goToSlide(activeSlide + 1) : goToSlide(activeSlide - 1);
    isDragging.current = false;
    if (sliderRef.current) sliderRef.current.style.cursor = "grab";
  };
  const onMouseLeave = () => { isDragging.current = false; };

  return (
    <div className="home-wrapper">
      {/* ── Ticker Bar ── */}
      <div className="ticker-bar">
        <div className="ticker-marquee">
          <div className="ticker-track">
            {marqueeItems.map((item, i) => (
              <div className="ticker-item" key={i}>
                <div className="ticker-info-col">
                  <div className="ticker-top-row">
                    <img
                      src={BITCOIN_ICON_URL}
                      alt="icon"
                      className="btc-icon"
                    />
                    <span className="ticker-label">{item.label}</span>
                    <span className="ticker-value">{item.value}</span>
                  </div>
                  <div className="ticker-change-group">
                    <span className="ticker-arrow" style={{ color: item.up ? "#00b386" : "#e04040" }}>
                      {item.up ? <IoIosArrowUp /> : <IoIosArrowDown />}
                    </span>
                    <span className="ticker-change" style={{ color: item.up ? "#00b386" : "#e04040" }}>
                      {item.change}
                    </span>
                    <span className="ticker-point" style={{ color: item.up ? "#00b386" : "#e04040" }}>
                      {item.point}
                    </span>
                  </div>
                </div>
                <div className="ticker-divider" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Stats Card ── */}
      <div className="stats-card">
        <div className="stat-item">
          <span className="stat-label">STRATEGIES<br />DEPLOYED</span>
          <span className="stat-value">24</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-label">ACTIVE<br />POSITIONS</span>
          <span className="stat-value">8</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-label">TOTAL TRADES</span>
          <span className="stat-value">1,284</span>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="quick-actions">
        {quickActions.map((action) => (
          <div className="action-item" key={action.label}>
            <div className="action-icon-box">
              <img src={action.icon} alt={action.label} className="action-icon" />
            </div>
            <span className="action-label">{action.label}</span>
          </div>
        ))}
      </div>

      {/* ── Swipeable Cards Slider ── */}
      <div
        className="cards-slider-viewport"
        ref={sliderRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
      >
        <div
          className="cards-slider-track"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {cardSlides.map((slide, sIdx) => (
            <div className="cards-slide" key={sIdx}>
              {slide.map((card) => (
                <div className="bottom-card" key={card.title}>
                  <h3 className="bottom-card-title">{card.title}</h3>
                  <p className="bottom-card-sub">{card.sub}</p>
                  <div className="bottom-card-footer">
                    <button className="bottom-card-btn">{card.btn}</button>
                    <img src={card.img} alt={card.title} className="bottom-card-illustration" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Dots Indicator ── */}
      <div className="dots-indicator">
        {cardSlides.map((_, idx) => (
          <span
            key={idx}
            className={`dot${idx === activeSlide ? " dot-active" : ""}`}
            onClick={() => goToSlide(idx)}
          />
        ))}
      </div>

      {/* MARKET SECTION */}
      <MarketSection marketData={marketData} />

      {/* MINI CARDS ROW */}
      <MiniCardsRow alertSlides={alertSlides} depositIcon={depositIcon} withdrawIcon={withdrawIcon} />

      {/* OWN HOUSE STRATEGIES */}
      <StrategySection strategySlides={strategySlides} />

      {/* TUTORIALS SECTION */}
      <TutorialsSection tutorialCards={tutorialCards} />

      {/* ════════════════════════════════════════
          AI STRATEGY BUILDER SECTION
      ════════════════════════════════════════ */}
      <div className="ai-builder-section">
        <div className="ai-builder-top-row">
          <div className="ai-builder-icon-box">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 2L12.5 7.5L18 6L13.5 10L16 16L11 12.5L6 16L8.5 10L4 6L9.5 7.5L11 2Z" fill="#4a9eff" />
              <circle cx="17" cy="4" r="1.5" fill="#4a9eff" />
              <circle cx="5" cy="17" r="1" fill="#4a9eff" />
            </svg>
          </div>
          <button className="ai-builder-pill">AI BUILDER</button>
        </div>

        <h2 className="ai-builder-heading">AI Strategy Builder</h2>
        <p className="ai-builder-desc">Turn your trading ideas into live strategies — powered by AI.</p>

        <ul className="ai-builder-list">
          <li>Backtest on historical data</li>
          <li>AI-powered parameter tuning</li>
          <li>Deploy in one click</li>
        </ul>

        <button className="ai-builder-try-btn">Try now &nbsp;→</button>
      </div>

      {/* bottom spacing */}
      <div style={{ height: 24 }} />
    </div>
  );
};

export default Home;