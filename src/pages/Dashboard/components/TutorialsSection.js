import React from "react";
import "../Home.css";

const TutorialsSection = ({ tutorialCards }) => {
  return (
    <div className="tutorials-section">
      <div className="tutorials-header">
        <div className="tutorials-header-left">
          <h2 className="tutorials-title">Tutorials</h2>
          <p className="tutorials-sub">Learn how to use Quantnity with our step-by-step tutorials</p>
        </div>
        <span className="tutorials-view-all">View all</span>
      </div>

      <div className="tutorials-scroll-row">
        {tutorialCards.map((card, i) => (
          <div className="tutorial-card" key={i}>
            <div className="tutorial-thumb-wrap">
              <img
                src={`https://img.youtube.com/vi/${card.videoId}/hqdefault.jpg`}
                alt={card.title}
                className="tutorial-thumb"
              />
              <div className="tutorial-play-overlay">
                <div className="tutorial-play-btn">
                  <svg viewBox="0 0 24 24" fill="red" width="42" height="42">
                    <circle cx="12" cy="12" r="12" fill="red" />
                    <polygon points="9.5,7 18,12 9.5,17" fill="white" />
                  </svg>
                </div>
              </div>
              <span className="tutorial-duration">{card.duration}</span>
            </div>
            <div className="tutorial-card-body">
              <p className="tutorial-card-title">{card.title}</p>
              <p className="tutorial-card-desc">{card.desc}</p>
              <div className="tutorial-card-footer">
                <span className="tutorial-author">{card.author}</span>
                <span className="tutorial-date">{card.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TutorialsSection;