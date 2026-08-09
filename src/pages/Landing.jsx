import React from "react";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <main className="landing-page">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-dot"></span>
          ABTalks
        </div>

        <Link to="/dashboard" className="nav-link">
          Dashboard
        </Link>
      </nav>

      <section className="hero">
        <div className="hero-badge">60 DAY CODING CHALLENGE</div>

        <h1>
          Build your streak.
          <br />
          <span>Ship every day.</span>
        </h1>

        <p className="hero-text">
          A focused coding challenge designed to help you build consistency,
          solve real problems, and prove your progress.
        </p>

        <div className="hero-actions">
          <Link to="/dashboard" className="primary-btn">
            Start Challenge →
          </Link>

          <Link to="/day/12" className="secondary-btn">
            View Today's Challenge
          </Link>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">🔥</div>
          <h3>Build a Streak</h3>
          <p>Stay consistent and keep your coding momentum alive.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Daily Challenges</h3>
          <p>One focused challenge every day for 60 days.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🏆</div>
          <h3>Earn Achievements</h3>
          <p>Unlock milestones as you complete your journey.</p>
        </div>
      </section>
    </main>
  );
}

export default Landing;