import React, { useState } from "react";
import "../Home.css";

const BITCOIN_ICON_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1280px-Bitcoin.svg.png";

const MarketSection = ({ marketData }) => {
  const [activeMarketTab, setActiveMarketTab] = useState("Losers");

  return (
    <div className="market-section">
      {/* Tabs */}
      <div className="market-tabs">
        {["Gainers", "Losers", "Movers"].map((tab) => (
          <button
            key={tab}
            className={`market-tab${activeMarketTab === tab ? " market-tab-active" : ""}`}
            onClick={() => setActiveMarketTab(tab)}
          >
            {tab}
            {activeMarketTab === tab && <span className="market-tab-underline" />}
          </button>
        ))}
      </div>

      {/* Table Header */}
      <div className="market-table-header">
        <span>Symbol</span>
        <span>Live Price</span>
      </div>

      {/* Market Rows */}
      <div className="market-list">
        {marketData[activeMarketTab].map((item, i) => (
          <div className="market-row" key={i}>
            <div className="market-row-left">
              <img
                src={BITCOIN_ICON_URL}
                alt="crypto icon"
                className="market-coin-icon"
              />
              <div className="market-name-col">
                <span className="market-symbol">{item.symbol}</span>
                <span className="market-pair">{item.pair}</span>
              </div>
            </div>
            <div className="market-row-right">
              <span className="market-price">{item.price}</span>
              <span
                className="market-change"
                style={{ color: item.up ? "#00b386" : "#e04040" }}
              >
                {item.change}&nbsp;{item.pct}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketSection;