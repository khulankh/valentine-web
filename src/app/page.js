"use client";

import { useState } from "react";
import "./globals.css";
import QASection from "../components/QASection";
import LetterSection from "../components/LetterSection"; // Make sure you create this component

export default function Home() {
  const [yesSize, setYesSize] = useState(1);
  const [noSize, setNoSize] = useState(1);
  const [showQA, setShowQA] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleYes = () => {
    setShowQA(true);
  };

  const handleNo = () => {
    setNoSize((prev) => Math.max(prev - 0.1, 0.5));
    setYesSize((prev) => Math.min(prev + 0.1, 2));
  };

  // Callback for QASection to show LetterSection after 6 seconds
  const handleQAComplete = () => {
    setTimeout(() => setShowLetter(true), 6000);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFE4EF",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px",
        fontFamily: "'Comic Sans MS', cursive, sans-serif",
      }}
    >
      {!showQA && !showLetter ? (
        <>
          <h1
            style={{ fontSize: "2rem", color: "#ff4d6d", marginBottom: "20px" }}
          >
            Will you be my Valentine?
          </h1>
          <img
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMThqenEwamQxbm01a3RoMzJ5cXFmOXk1MXpteGJkcmM0cGRxazJjdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l4pTdcifPZLpDjL1e/giphy.gif"
            alt="Cute lovely bear"
            style={{
              width: "250px",
              marginBottom: "20px",
              borderRadius: "20px",
            }}
          />
          <div style={{ display: "flex", gap: "20px" }}>
            <button
              id="yes"
              onClick={handleYes}
              style={{
                transform: `scale(${yesSize})`,
                backgroundColor: "#ff4d6d",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
                transition: "all 0.3s ease",
              }}
            >
              Yes
            </button>
            <button
              id="no"
              onClick={handleNo}
              style={{
                transform: `scale(${noSize})`,
                backgroundColor: "#ff80bf",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
                transition: "all 0.3s ease",
              }}
            >
              No
            </button>
          </div>
        </>
      ) : showQA && !showLetter ? (
        <QASection onComplete={handleQAComplete} />
      ) : (
        <LetterSection />
      )}
    </main>
  );
}
