"use client";

import { useState, useEffect, useRef } from "react";

export default function QASection({ onComplete }) {
  const [answers, setAnswers] = useState({ q1: "", q2: "", q3: "" });
  const [result, setResult] = useState("");
  const [showFireworks, setShowFireworks] = useState(false);
  const canvasRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAnswers((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    let correct = 0;
    if (answers.q1 === "2024-08-14") correct++;
    if (answers.q2 === "2024-11-12") correct++;
    if (answers.q3 === "Buuz") correct++;

    if (correct === 3) {
      setResult("🎉 All answers correct! You’re amazing! 💖");
      setShowFireworks(true);

      // Wait 6 seconds, then trigger next section
      setTimeout(() => {
        setShowFireworks(false);
        if (onComplete) onComplete();
      }, 6000);
    } else {
      setResult(`❌ You got ${correct}/3 correct. Try again! 💌`);
      setShowFireworks(false);
    }
  };

  // Big fireworks logic (same as before)
  useEffect(() => {
    if (!showFireworks) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ff4d6d", "#ff66aa", "#ffb6c1", "#fff0f6", "#ff80bf"];
    let fireworks = [];
    let particles = [];

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height * 0.5 + 50;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.exploded = false;
      }
      update() {
        if (!this.exploded) {
          this.y -= 8;
          if (this.y <= this.targetY) {
            this.explode();
            this.exploded = true;
          } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
          }
        }
      }
      explode() {
        const count = 50 + Math.random() * 50;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * 2 * Math.PI;
          const speed = Math.random() * 5 + 2;
          particles.push({
            x: this.x,
            y: this.y,
            dx: Math.cos(angle) * speed,
            dy: Math.sin(angle) * speed,
            radius: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 100 + Math.random() * 50,
          });
        }
      }
    }

    const animate = () => {
      ctx.fillStyle = "rgba(255,228,239,0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.05) fireworks.push(new Firework());
      fireworks.forEach((fw, i) => {
        fw.update();
        if (fw.exploded) fireworks.splice(i, 1);
      });

      particles.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;
        p.dy += 0.05;
        p.radius *= 0.96;
        p.life--;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        if (p.life <= 0 || p.radius < 0.5) particles.splice(i, 1);
      });

      if (showFireworks) requestAnimationFrame(animate);
    };

    animate();

    return () => {
      fireworks.length = 0;
      particles.length = 0;
    };
  }, [showFireworks]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "500px",
        marginTop: "20px",
        position: "relative",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <h2 style={{ color: "#ff4d6d", marginBottom: "20px" }}>
          💌 Answer these questions 💌
        </h2>

        {/* Question 1 */}
        <div
          style={{
            backgroundColor: "#fff0f6",
            padding: "15px",
            borderRadius: "15px",
            marginBottom: "15px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p>1. When did we first meet?</p>
          <input
            type="date"
            name="q1"
            value={answers.q1}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "10px",
              border: "1px solid #ffb6c1",
              marginTop: "5px",
            }}
          />
        </div>

        {/* Question 2 */}
        <div
          style={{
            backgroundColor: "#fff0f6",
            padding: "15px",
            borderRadius: "15px",
            marginBottom: "15px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p>2. When did we start dating?</p>
          <input
            type="date"
            name="q2"
            value={answers.q2}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "10px",
              border: "1px solid #ffb6c1",
              marginTop: "5px",
            }}
          />
        </div>

        {/* Question 3 */}
        <div
          style={{
            backgroundColor: "#fff0f6",
            padding: "15px",
            borderRadius: "15px",
            marginBottom: "15px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p>3. Choose my least favorite food:</p>
          {["Buuz", "Tsuiwan", "Huushuur", "Mantuun buuz"].map((choice) => (
            <label key={choice} style={{ display: "block", marginTop: "5px" }}>
              <input
                type="radio"
                name="q3"
                value={choice}
                checked={answers.q3 === choice}
                onChange={handleChange}
              />
              <span style={{ marginLeft: "8px" }}>{choice}</span>
            </label>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          style={{
            backgroundColor: "#ff4d6d",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "18px",
            marginTop: "10px",
            transition: "all 0.3s ease",
          }}
        >
          Submit
        </button>

        {result && (
          <p style={{ marginTop: "20px", fontSize: "20px", color: "#ff4d6d" }}>
            {result}
          </p>
        )}
      </div>
    </div>
  );
}
