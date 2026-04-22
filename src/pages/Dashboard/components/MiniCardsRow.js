import React, { useState, useRef } from "react";
import { IoIosArrowForward } from "react-icons/io";
import "../Home.css";

const BITCOIN_ICON_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1280px-Bitcoin.svg.png";

const MiniCardsRow = ({ alertSlides, depositIcon, withdrawIcon }) => {
  const [activeAlertSlide, setActiveAlertSlide] = useState(0);
  const alertTouchStart = useRef(null);
  const alertDragStart = useRef(null);
  const alertDragging = useRef(false);
  const alertRef = useRef(null);

  const goToAlertSlide = (idx) =>
    setActiveAlertSlide(Math.max(0, Math.min(idx, alertSlides.length - 1)));

  // Alert slider – touch
  const onAlertTouchStart = (e) => { alertTouchStart.current = e.touches[0].clientX; };
  const onAlertTouchEnd = (e) => {
    if (alertTouchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - alertTouchStart.current;
    if (Math.abs(dx) > 30)
      dx < 0 ? goToAlertSlide(activeAlertSlide + 1) : goToAlertSlide(activeAlertSlide - 1);
    alertTouchStart.current = null;
  };

  // Alert slider – mouse drag
  const onAlertMouseDown = (e) => { alertDragging.current = true; alertDragStart.current = e.clientX; };
  const onAlertMouseUp = (e) => {
    if (!alertDragging.current) return;
    const dx = e.clientX - alertDragStart.current;
    if (Math.abs(dx) > 30)
      dx < 0 ? goToAlertSlide(activeAlertSlide + 1) : goToAlertSlide(activeAlertSlide - 1);
    alertDragging.current = false;
  };
  const onAlertMouseLeave = () => { alertDragging.current = false; };

  return (
    <div className="mini-cards-row">
      {/* Alert Card */}
      <div
        className="mini-card"
        ref={alertRef}
        onTouchStart={onAlertTouchStart}
        onTouchEnd={onAlertTouchEnd}
        onMouseDown={onAlertMouseDown}
        onMouseUp={onAlertMouseUp}
        onMouseLeave={onAlertMouseLeave}
      >
        <div className="mini-card-header">
          <span className="mini-card-title">Alert</span>
          <IoIosArrowForward className="mini-card-chevron" />
        </div>

        {/* Sliding alert content */}
        <div className="mini-alert-slider">
          <div
            className="mini-alert-track"
            style={{ transform: `translateX(-${activeAlertSlide * 100}%)` }}
          >
            {alertSlides.map((slide, idx) => (
              <div className="mini-alert-slide" key={idx}>
                <div className="mini-alert-pair-row">
                  <img
                    src={BITCOIN_ICON_URL}
                    alt="bitcoin"
                    className="mini-coin-icon"
                  />
                  <span className="mini-alert-pair">{slide.pair}</span>
                </div>
                <div className="mini-alert-text-group">
                  <p className="mini-alert-msg">{slide.msg}</p>
                  <p className="mini-alert-cond">{slide.cond}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alert dots */}
        <div className="mini-dots">
          {alertSlides.map((_, idx) => (
            <span
              key={idx}
              className={`mini-dot${idx === activeAlertSlide ? " mini-dot-active" : ""}`}
              onClick={() => goToAlertSlide(idx)}
            />
          ))}
        </div>
      </div>

      {/* Wallet Card */}
      <div className="mini-card mini-wallet-card">
        <div className="mini-card-header">
          <span className="mini-card-title">Wallet</span>
          <IoIosArrowForward className="mini-card-chevron" />
        </div>

        <div className="mini-wallet-amount-row">
          <div className="mini-wallet-icon">$</div>
          <span className="mini-wallet-amount">200.00</span>
        </div>
        <p className="mini-wallet-updated">Updated 5 mins ago</p>

        <div className="mini-wallet-actions">
          <button className="mini-wallet-btn">
            <img src={depositIcon} alt="deposit" className="mini-action-icon" />
            Deposit
          </button>
          <div className="mini-wallet-btn-divider" />
          <button className="mini-wallet-btn">
            <img src={withdrawIcon} alt="withdraw" className="mini-action-icon" />
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
};

export default MiniCardsRow;