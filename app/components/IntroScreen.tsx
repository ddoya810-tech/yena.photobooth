"use client";

import { useState } from "react";
import Background from "./Background";

interface IntroScreenProps {
  onStart: (to: string, message: string, senderName: string) => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");
  const [senderName, setSenderName] = useState("");

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-cormorant), serif",
    fontStyle: "italic",
    fontSize: 18,
    color: "#444",
    display: "block",
    marginBottom: 4,
  };

  const inputStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1.5px dashed var(--underline)",
    outline: "none",
    padding: "4px 2px 6px",
    fontSize: 18,
  };

  const fieldWrap: React.CSSProperties = {
    marginBottom: 20,
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        padding: 24,
        position: "relative",
      }}
    >
      <Background />

      {/* 카드 */}
      <div
        style={{
          width: 340,
          backgroundImage: "url('/papercard2.png')",
          backgroundSize: "120%",
          backgroundPosition: "center",
          borderRadius: 12,
          padding: "20px 20px 24px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* "With love" 헤더 */}
        <p
          style={{
            fontFamily: "var(--font-italianno), cursive",
            fontSize: 44,
            color: "var(--red)",
            textAlign: "center",
            marginBottom: 20,
            lineHeight: 1.2,
          }}
        >
          With love
        </p>

        {/* To */}
        <div style={fieldWrap}>
          <label style={labelStyle}>To :</label>
          <input
            type="text"
            className="cursive-input"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="Name here"
            maxLength={20}
            style={inputStyle}
          />
        </div>

        {/* Text */}
        <div style={fieldWrap}>
          <label style={labelStyle}>Text :</label>
          <textarea
            className="cursive-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Text here"
            maxLength={120}
            rows={2}
            style={{
              ...inputStyle,
              resize: "none",
              lineHeight: 1.7,
            }}
          />
        </div>

        {/* from */}
        <div style={{ ...fieldWrap, marginBottom: 0 }}>
          <label style={labelStyle}>from :</label>
          <input
            type="text"
            className="cursive-input"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Name here"
            maxLength={20}
            style={inputStyle}
          />
        </div>
      </div>

      {/* 시작 버튼 — 카드 밖, 별도 분리 */}
      <button
        onClick={() => onStart(to.trim(), message.trim(), senderName.trim())}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          width: 200,
          padding: "13px 0",
          background: "#EC7777",
          color: "#fff",
          border: "none",
          borderRadius: 16,
          fontSize: 18,
          fontWeight: 600,
          cursor: "pointer",
          zIndex: 1,
          boxShadow: "0 3px 10px rgba(236,119,119,0.35)",
        }}
      >
        <span style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "rgba(255, 210, 210, 0.8)",
          flexShrink: 0,
        }} />
        시작하기
      </button>
    </div>
  );
}
