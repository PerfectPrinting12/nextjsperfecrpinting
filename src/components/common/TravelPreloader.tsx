"use client";
import React, { useEffect, useState } from "react";

export default function TravelPreloader() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }, 1100);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "opacity 0.5s ease, visibility 0.5s ease",
        opacity: fading ? 0 : 1,
        visibility: fading ? "hidden" : "visible",
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      {/* Travel Spinning Animation (No Logo) */}
      <div
        style={{
          position: "relative",
          width: "120px",
          height: "120px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "26px",
        }}
      >
        {/* Outer dashed compass/orbit path */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "1.5px dashed rgba(255, 255, 255, 0.2)",
          }}
        />

        {/* Smooth Spinning Gradient Arc */}
        <div
          style={{
            position: "absolute",
            inset: "-2px",
            borderRadius: "50%",
            border: "2px solid transparent",
            borderTopColor: "#e53e3e",
            borderRightColor: "rgba(229, 62, 62, 0.4)",
            animation: "as-spin 1.2s cubic-bezier(0.5, 0.1, 0.4, 0.9) infinite",
            filter: "drop-shadow(0 0 8px rgba(229, 62, 62, 0.7))",
          }}
        />

        {/* Orbiting Red Airplane */}
        <div
          style={{
            position: "absolute",
            inset: "-8px",
            animation: "as-spin 1.8s linear infinite",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-2px",
              left: "50%",
              transform: "translateX(-50%) rotate(90deg)",
              width: "20px",
              height: "20px",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#e53e3e">
              <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" />
            </svg>
          </div>
        </div>

        {/* Center: Minimalist Mountain Peaks Silhouette */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "50px",
            height: "50px",
          }}
        >
          <svg width="36" height="30" viewBox="0 0 42 34" fill="none">
            <path
              d="M3 31L17 8L25 21L30 14L39 31H3Z"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M17 8L21 15L25 21"
              stroke="#e53e3e"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M30 14L33 19"
              stroke="#e53e3e"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Brand Name */}
      <h2
        style={{
          fontFamily: "'Segoe UI', Roboto, sans-serif",
          fontWeight: 800,
          fontSize: "17px",
          letterSpacing: "4px",
          color: "#ffffff",
          margin: "0 0 6px 0",
          textTransform: "uppercase",
        }}
      >
        AMAZING <span style={{ color: "#e53e3e" }}>SAFAR</span>
      </h2>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "'Segoe UI', Roboto, sans-serif",
          fontSize: "11px",
          letterSpacing: "2.5px",
          color: "rgba(255, 255, 255, 0.45)",
          margin: 0,
          textTransform: "uppercase",
        }}
      >
        EXPLORING NORTHERN PAKISTAN
      </p>

      <style jsx global>{`
        @keyframes as-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
