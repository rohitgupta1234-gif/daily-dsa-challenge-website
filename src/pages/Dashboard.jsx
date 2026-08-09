import React, { useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [streak, setStreak] = useState(11);
  const [completed, setCompleted] = useState(11);
  const totalDays = 60;

  const progress = Math.round((completed / totalDays) * 100);

  const handleRescue = () => {
    setStreak(streak + 1);
  };

  return (
    <main className="dashboard-page">
      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-dot"></span>
          ABTalks
        </Link>

        <Link to="/day/12" className="nav-link">
          Today's Challenge →
        </Link>
      </nav>

      <section className="dashboard-header">
        <div>
          <p className="eyebrow">YOUR JOURNEY</p>
          <h1>Keep going, Rohit.</h1>
          <p>Small progress every day becomes a big result.</p>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card highlight">
          <span className="stat-icon">🔥</span>
          <p>Current Streak</p>
          <h2>{streak} days</h2>
          <span className="positive">Keep it alive!</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <p>Challenges Done</p>
          <h2>{completed}/60</h2>
          <span>{progress}% complete</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🏆</span>
          <p>Achievements</p>
          <h2>4</h2>
          <span>Unlocked</span>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="main-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DAY 12</p>
              <h2>Today's Challenge</h2>
            </div>

            <span className="status-badge">IN PROGRESS</span>
          </div>

          <h3>Array Rotation</h3>

          <p className="challenge-description">
            Rotate an array to the right by K positions while keeping your
            solution efficient.
          </p>

          <div className="challenge-meta">
            <span>💻 DSA</span>
            <span>⏱ 30 min</span>
            <span>⭐ Medium</span>
          </div>

          <Link to="/day/12" className="primary-btn">
            Open Challenge →
          </Link>
        </div>

        <div className="side-card">
          <p className="eyebrow">60 DAY PROGRESS</p>

          <div className="progress-number">{progress}%</div>

          <div className="progress-track">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <p>
            {completed} completed · {totalDays - completed} remaining
          </p>
        </div>
      </section>

      <section className="rescue-card">
        <div>
          <p className="eyebrow">MISSED A DAY?</p>
          <h2>Protect your streak</h2>
          <p>
            Use Streak Rescue to recover from an occasional missed challenge.
          </p>
        </div>

        <button onClick={handleRescue} className="secondary-btn">
          Rescue Streak
        </button>
      </section>

      <section className="achievements">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MILESTONES</p>
            <h2>Achievements</h2>
          </div>
        </div>

        <div className="achievement-grid">
          <div className="achievement-card unlocked">
            <span>🔥</span>
            <h3>7 Day Streak</h3>
            <p>Completed</p>
          </div>

          <div className="achievement-card unlocked">
            <span>⚡</span>
            <h3>10 Challenges</h3>
            <p>Completed</p>
          </div>

          <div className="achievement-card unlocked">
            <span>🚀</span>
            <h3>First Week</h3>
            <p>Completed</p>
          </div>

          <div className="achievement-card">
            <span>🏆</span>
            <h3>30 Day Streak</h3>
            <p>19 days remaining</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;