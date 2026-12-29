
"use client";

import { useState } from "react";
import Image from "next/image";
import "./LaunchPage.css";

const confettiColors = [
  "#FFD700",
  "#FF6A00",
  "#FFFFFF",
  "#E63946",
  "#FFB347",
  "#00C2A8",
];

export default function LaunchPage() {
  const [isLaunching, setIsLaunching] = useState(false);

  const handleLaunch = () => {
    if (isLaunching) return;

    setIsLaunching(true);

    // Redirect after the ribbon-cutting celebration
    window.setTimeout(() => {
      window.location.assign("https://kodix.co.in");
    }, 3500);
  };

  return (
    <main className={`launch-page ${isLaunching ? "is-launching" : ""}`}>
      <div className="launch-background-grid" />
      <div className="launch-glow launch-glow-one" />
      <div className="launch-glow launch-glow-two" />

      {/* Confetti celebration */}
      {isLaunching && (
        <div className="launch-confetti" aria-hidden="true">
          {Array.from({ length: 65 }, (_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i % 12) * 0.08}s`,
                animationDuration: `${2 + (i % 5) * 0.3}s`,
                backgroundColor:
                  confettiColors[i % confettiColors.length],
              }}
            />
          ))}
        </div>
      )}

      <div className="launch-content">
        {/* Logo */}
        <div className="launch-logo">
          <Image
            src="/images/kodix-logo1.png"
            alt="KODIX Technologies"
            width={220}
            height={90}
            priority
            className="launch-logo-image"
          />
        </div>

        {/* Announcement */}
        <div className="launch-badge">
          <span className="launch-badge-dot" />
          THE GRAND DIGITAL LAUNCH
        </div>

        <p className="launch-overline">A NEW JOURNEY BEGINS</p>

        <h1>
          A New <span>Beginning.</span>
        </h1>

        <div className="launch-date">
          <span className="launch-date-line" />
          <span>01 JANUARY 2027</span>
          <span className="launch-date-line" />
        </div>

        <p className="launch-intro">
          A vision becomes reality. A new chapter in digital
          innovation begins today.
        </p>

        {/* Official launch information */}
        <div className="launch-official">
          <span>OFFICIALLY LAUNCHED BY</span>
          <h2>[Name of the Chief Guest]</h2>
          <p>Guest of Honour</p>
        </div>

        {/* Ribbon ceremony */}
        <div className="ribbon-ceremony">
          <div className="ribbon ribbon-left" />
          <div className="ribbon ribbon-right" />

          <div className="ribbon-scissors" aria-hidden="true">
            ✂
          </div>

          {isLaunching && (
            <div className="ribbon-cut-message">
              <span>THE JOURNEY BEGINS!</span>
            </div>
          )}
        </div>

        {/* Launch button */}
        <button
          type="button"
          className="launch-button"
          onClick={handleLaunch}
          disabled={isLaunching}
        >
          <span>
            {isLaunching ? "CELEBRATING..." : "LAUNCH WEBSITE"}
          </span>
          <span className="launch-button-arrow">↗</span>
        </button>

        <p className="launch-button-note">
          {isLaunching
            ? "Taking you to the KODIX website..."
            : "Click to begin the journey"}
        </p>

        <div className="launch-footer">
          <span>INNOVATION</span>
          <i />
          <span>TECHNOLOGY</span>
          <i />
          <span>GROWTH</span>
        </div>
      </div>
    </main>
  );
}
