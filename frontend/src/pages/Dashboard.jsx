import { useState, useRef } from "react";
import { askAI } from "../services/api";

export default function Dashboard({ user }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  // --- Voice Input (Speech-to-Text) ---
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("❌ Speech Recognition not supported. Use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript); // put speech in input
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  // --- Voice Output (Text-to-Speech) ---
  const speakText = (text) => {
    if (!("speechSynthesis" in window)) {
      console.error("❌ Speech synthesis not supported");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.pitch = 1;
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  // --- Ask AI ---
  const handleAsk = async (e) => {
    e?.preventDefault();
    if (!question.trim()) return;

    const newMessage = { role: "user", text: question };
    setMessages((prev) => [...prev, newMessage]);
    setLoading(true);
    setQuestion("");

    try {
      const res = await askAI(question, localStorage.getItem("token"));
      const answer = res.data.answer || "Sorry, I couldn't respond.";

      const aiMessage = { role: "ai", text: answer };
      setMessages((prev) => [...prev, aiMessage]);

      // Speak out the AI response
      speakText(answer);
    } catch (err) {
      console.error("AI request error:", err);
      const errorMsg = { role: "ai", text: "⚠️ Error: Could not get AI response." };
      setMessages((prev) => [...prev, errorMsg]);
      speakText("Error: Could not get AI response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "30px auto",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        gap: "20px",
      }}
    >
      {/* Left Panel: User Info */}
      <div
        style={{
          flex: 1,
          border: "1px solid #ccc",
          borderRadius: "12px",
          padding: "20px",
          background: "#f5f5f5",
        }}
      >
        <h2>Welcome, {user?.name || "User"}</h2>
        <p>
          <strong>Balance:</strong> ${user?.balance || 0}
        </p>
        <p>
          <strong>Email:</strong> {user?.email || "user@example.com"}
        </p>
        <p>
          <strong>Phone:</strong> {user?.phone || "+1 234 567 890"}
        </p>
        <p>
          <strong>Address:</strong> {user?.address || "123 Main St, City, Country"}
        </p>

        <h3 style={{ marginTop: "20px" }}>Your Cards</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div
            style={{
              padding: "15px",
              borderRadius: "12px",
              background: "#007bff",
              color: "#fff",
            }}
          >
            <p>**** **** **** 1234</p>
            <p>Visa | Exp: 12/26</p>
          </div>
          <div
            style={{
              padding: "15px",
              borderRadius: "12px",
              background: "#333",
              color: "#fff",
            }}
          >
            <p>**** **** **** 5678</p>
            <p>Mastercard | Exp: 07/25</p>
          </div>
        </div>
      </div>

      {/* Right Panel: AI Chatbot */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          border: "1px solid #ccc",
          borderRadius: "12px",
          padding: "20px",
          background: "#fff",
        }}
      >
        <h3>🎙️ AI Banking Assistant</h3>
        <div
          style={{
            flex: 1,
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "10px",
            overflowY: "auto",
            marginBottom: "10px",
            background: "#f9f9f9",
          }}
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                textAlign: msg.role === "user" ? "right" : "left",
                margin: "5px 0",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  padding: "8px 12px",
                  borderRadius: "12px",
                  background: msg.role === "user" ? "#007bff" : "#e0e0e0",
                  color: msg.role === "user" ? "#fff" : "#000",
                }}
              >
                {msg.text}
              </span>
            </div>
          ))}
          {loading && <p>AI is typing...</p>}
        </div>

        {/* Input + Buttons */}
        <form onSubmit={handleAsk} style={{ display: "flex", gap: "8px" }}>
          <input
            type="text"
            placeholder="Ask your banking assistant..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: "#007bff",
              color: "#fff",
            }}
          >
            Send
          </button>
          <button
            type="button"
            onClick={startListening}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: listening ? "#dc3545" : "#28a745",
              color: "#fff",
            }}
          >
            {listening ? "🎙️ Listening..." : "🎤 Speak"}
          </button>
          <button
            type="button"
            onClick={() => speakText("Hello, I am your banking assistant.")}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: "#6f42c1",
              color: "#fff",
            }}
          >
            🔊 Test Voice
          </button>
        </form>
      </div>
    </div>
  );
}
