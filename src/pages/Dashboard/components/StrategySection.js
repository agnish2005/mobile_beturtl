import React, { useState, useRef } from "react";
import "../Home.css";

const StrategySection = ({ strategySlides }) => {
  const [activeStrategySlide, setActiveStrategySlide] = useState(0);
  const stratTouchStart = useRef(null);
  const stratDragging = useRef(false);
  const stratDragStart = useRef(null);

  const goToStrategySlide = (idx) =>
    setActiveStrategySlide(Math.max(0, Math.min(idx, strategySlides.length - 1)));

  const onStratTouchStart = (e) => { stratTouchStart.current = e.touches[0].clientX; };
  const onStratTouchEnd = (e) => {
    if (stratTouchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - stratTouchStart.current;
    if (Math.abs(dx) > 30) dx < 0 ? goToStrategySlide(activeStrategySlide + 1) : goToStrategySlide(activeStrategySlide - 1);
    stratTouchStart.current = null;
  };
  const onStratMouseDown = (e) => { stratDragging.current = true; stratDragStart.current = e.clientX; };
  const onStratMouseUp = (e) => {
    if (!stratDragging.current) return;
    const dx = e.clientX - stratDragStart.current;
    if (Math.abs(dx) > 30) dx < 0 ? goToStrategySlide(activeStrategySlide + 1) : goToStrategySlide(activeStrategySlide - 1);
    stratDragging.current = false;
  };
  const onStratMouseLeave = () => { stratDragging.current = false; };

  return (
    <div className="strategy-section">
      <div className="strategy-section-header">
        <h2 className="strategy-section-title">Own House strategies</h2>
        <p className="strategy-section-sub">Create your own personalized strategy</p>
      </div>

      <div
        className="strategy-slider-viewport"
        onTouchStart={onStratTouchStart}
        onTouchEnd={onStratTouchEnd}
        onMouseDown={onStratMouseDown}
        onMouseUp={onStratMouseUp}
        onMouseLeave={onStratMouseLeave}
      >
        <div
          className="strategy-slider-track"
          style={{ transform: `translateX(-${activeStrategySlide * 100}%)` }}
        >
          {strategySlides.map((s, sIdx) => (
            <div className="strategy-card" key={sIdx}>
              <div className="strategy-card-top">
                <h3 className="strategy-card-name">{s.name}</h3>
                {s.badge && <span className="strategy-badge">{s.badge}</span>}
              </div>
              <div className="strategy-tags">
                {s.tags.map((tag) => (
                  <span className="strategy-tag" key={tag}>{tag}</span>
                ))}
              </div>
              <p className="strategy-desc">{s.desc}</p>
              <div className="strategy-divider" />
              <div className="strategy-stats-grid">
                {s.stats.slice(0, 3).map((st) => (
                  <div className="strategy-stat-item" key={st.label}>
                    <span className="strategy-stat-label">{st.label}</span>
                    <span className="strategy-stat-value" style={{ color: st.up ? "#1aab6d" : "#e04040" }}>{st.value}</span>
                  </div>
                ))}
              </div>
              <div className="strategy-stats-grid">
                {s.stats.slice(3).map((st) => (
                  <div className="strategy-stat-item" key={st.label}>
                    <span className="strategy-stat-label">{st.label}</span>
                    <span className="strategy-stat-value" style={{ color: st.up ? "#111" : "#e04040" }}>{st.value}</span>
                  </div>
                ))}
              </div>
              <div className="strategy-actions">
                <button className="strategy-btn-outline">View Details</button>
                <button className="strategy-btn-filled">Activate Bot</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="strategy-dots">
        {strategySlides.map((_, idx) => (
          <span
            key={idx}
            className={`strategy-dot${idx === activeStrategySlide ? " strategy-dot-active" : ""}`}
            onClick={() => goToStrategySlide(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default StrategySection;