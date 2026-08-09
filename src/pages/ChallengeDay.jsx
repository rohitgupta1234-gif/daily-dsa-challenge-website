import React, { useState } from "react";
import { Link } from "react-router-dom";

function ChallengeDay() {
  const [completed, setCompleted] = useState(false);
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");

  return (
    <main className="challenge-page">
      <nav className="navbar">
        <Link to="/dashboard" className="brand">
          <span className="brand-dot"></span>
          ABTalks
        </Link>

        <Link to="/dashboard" className="nav-link">
          ← Dashboard
        </Link>
      </nav>

      <section className="challenge-header">
        <div className="day-number">DAY 12 / 60</div>

        <h1>Array Rotation</h1>

        <p>
          Rotate an array to the right by K positions using an efficient
          approach.
        </p>

        <div className="challenge-meta">
          <span>💻 DSA</span>
          <span>⭐ Medium</span>
          <span>⏱ 30 min</span>
        </div>
      </section>

      <section className="problem-card">
        <p className="eyebrow">PROBLEM</p>

        <h2>Rotate the array</h2>

        <p>
          Given an array of integers and an integer K, rotate the array to the
          right by K positions.
        </p>

        <div className="example-box">
          <strong>Example</strong>

          <p>
            Input: <code>[1, 2, 3, 4, 5], K = 2</code>
          </p>

          <p>
            Output: <code>[4, 5, 1, 2, 3]</code>
          </p>
        </div>

        <div className="constraints">
          <h3>Constraints</h3>

          <ul>
            <li>1 ≤ array length ≤ 100,000</li>
            <li>0 ≤ K ≤ 100,000</li>
            <li>Try to achieve O(n) time complexity.</li>
          </ul>
        </div>
      </section>

      <section className="proof-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PROOF OF WORK</p>
            <h2>Submit your progress</h2>
          </div>
        </div>

        <label>GitHub Repository</label>

        <input
          type="url"
          placeholder="https://github.com/username/repository"
          value={github}
          onChange={(e) => setGithub(e.target.value)}
        />

        <label>LinkedIn Post</label>

        <input
          type="url"
          placeholder="https://linkedin.com/posts/..."
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
        />

        <button
          className="primary-btn full-width"
          onClick={() => setCompleted(true)}
        >
          {completed ? "✓ Challenge Completed" : "Mark Challenge Complete"}
        </button>

        {completed && (
          <div className="success-message">
            🎉 Great work! Your Day 12 challenge is complete.
          </div>
        )}
      </section>
    </main>
  );
}

export default ChallengeDay;