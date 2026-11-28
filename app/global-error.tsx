"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f8fbfc",
          color: "#172d36",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main style={{ maxWidth: 440, padding: 32, textAlign: "center" }}>
          <h1 style={{ fontSize: 28 }}>Temporarily unavailable</h1>
          <p style={{ lineHeight: 1.6 }}>We could not load the store. Please try again shortly.</p>
          <button
            onClick={reset}
            style={{
              marginTop: 16,
              minHeight: 44,
              padding: "10px 20px",
              border: 0,
              borderRadius: 8,
              background: "#08788c",
              color: "white",
              cursor: "pointer",
            }}
            type="button"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
