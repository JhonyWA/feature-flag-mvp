import { useState } from "react";
import { useFeatureFlag, sendFlagFeedback } from "@jhony/feature-flag-sdk";

const FLAG_KEY = "background_darkmode";

function DarkModePlayground() {
  const { enabled: darkModeEnabled, ready } = useFeatureFlag(FLAG_KEY);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const containerStyle = {
    minHeight: "100vh",
    margin: 0,
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.3s, color 0.3s",
    backgroundColor: darkModeEnabled ? "#020617" : "#f3f4f6",
    color: darkModeEnabled ? "#e5e7eb" : "#111827",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  };

  const cardStyle = {
    maxWidth: "520px",
    width: "100%",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    backgroundColor: darkModeEnabled ? "#020617" : "#ffffff",
    border: darkModeEnabled ? "1px solid #1f2937" : "1px solid #e5e7eb",
  };

  const badgeStyle = {
    padding: "0.25rem 0.75rem",
    borderRadius: "999px",
    fontSize: "0.75rem",
    fontWeight: 600,
    border: "1px solid",
    borderColor: darkModeEnabled ? "#10b981" : "#4b5563",
    backgroundColor: darkModeEnabled ? "rgba(16,185,129,0.15)" : "rgba(156,163,175,0.1)",
    color: darkModeEnabled ? "#6ee7b7" : "#111827",
  };

  const previewBoxStyle = {
    marginTop: "1rem",
    borderRadius: "10px",
    padding: "1rem",
    border: "1px solid",
    borderColor: darkModeEnabled ? "#374151" : "#e5e7eb",
    background: darkModeEnabled
      ? "linear-gradient(to bottom right, #111827, #020617)"
      : "linear-gradient(to bottom right, #f9fafb, #e5e7eb)",
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (!rating) {
      setError("Please select a rating.");
      return;
    }

    try {
      setSubmitting(true);

      await sendFlagFeedback({
        flagKey: FLAG_KEY,
        rating,
        comment,
      });

      setSubmitted(true);
      setRating(0);
      setComment("");
    } catch (err) {
      console.error(err);
      setError("Could not send feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 600, marginBottom: "0.5rem" }}>
        Feature Flag Simulation – Dark Mode
      </h1>
      <p style={{ fontSize: "0.9rem", opacity: 0.8, marginBottom: "1.5rem" }}>
        Toggle the <code>{FLAG_KEY}</code> flag in your backend and see this page react
        in real time. Then, leave feedback about the experience.
      </p>

      <div style={cardStyle}>
        {/* Flag state */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <div>
            <p style={{ fontSize: "0.8rem", opacity: 0.7 }}>Current flag</p>
            <p style={{ fontSize: "1rem", fontWeight: 600 }}>{FLAG_KEY}</p>
          </div>
          <span style={badgeStyle}>
            {!ready ? "LOADING..." : darkModeEnabled ? "ENABLED" : "DISABLED"}
          </span>
        </div>

        {/* Experience preview */}
        <div style={previewBoxStyle}>
          <p
            style={{
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              opacity: 0.8,
              marginBottom: "0.25rem",
            }}
          >
            Live preview
          </p>
          <p style={{ fontSize: "1rem", fontWeight: 500, marginBottom: "0.25rem" }}>
            {darkModeEnabled ? "Dark mode is ON 🌚" : "Dark mode is OFF 🌞"}
          </p>
          <p style={{ fontSize: "0.8rem", opacity: 0.8 }}>
            This is how your end users would see the UI with the current flag value.
          </p>
        </div>

        {/* Feedback form */}
        <form onSubmit={handleSubmit} style={{ marginTop: "1.5rem" }}>
          <p style={{ fontSize: "0.9rem", fontWeight: 500, marginBottom: "0.5rem" }}>
            How do you feel about this change?
          </p>

          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                style={{
                  flex: 1,
                  padding: "0.5rem 0",
                  borderRadius: "999px",
                  border: "1px solid",
                  borderColor: rating === value ? "#10b981" : "#4b5563",
                  backgroundColor:
                    rating === value
                      ? "rgba(16,185,129,0.2)"
                      : darkModeEnabled
                      ? "#020617"
                      : "#f9fafb",
                  color: darkModeEnabled ? "#e5e7eb" : "#111827",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                {value}
              </button>
            ))}
          </div>

          <textarea
            placeholder="Tell us briefly why you picked this score (optional)..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            style={{
              width: "100%",
              resize: "vertical",
              borderRadius: "8px",
              border: "1px solid",
              borderColor: darkModeEnabled ? "#4b5563" : "#d1d5db",
              padding: "0.5rem 0.75rem",
              fontSize: "0.85rem",
              backgroundColor: darkModeEnabled ? "#020617" : "#ffffff",
              color: darkModeEnabled ? "#e5e7eb" : "#111827",
              marginBottom: "0.5rem",
            }}
          />

          {error && (
            <p style={{ color: "#f97373", fontSize: "0.8rem", marginBottom: "0.25rem" }}>
              {error}
            </p>
          )}

          {submitted && (
            <p style={{ color: "#10b981", fontSize: "0.8rem", marginBottom: "0.25rem" }}>
              Thanks for your feedback! 🙌
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              marginTop: "0.25rem",
              width: "100%",
              padding: "0.6rem 1rem",
              borderRadius: "999px",
              border: "none",
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: submitting ? "default" : "pointer",
              backgroundColor: submitting ? "#6b7280" : "#10b981",
              color: "#f9fafb",
            }}
          >
            {submitting ? "Sending..." : "Send feedback"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default DarkModePlayground;
