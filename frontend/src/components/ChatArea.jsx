import { useEffect, useRef, useState } from "react";

const API = "http://localhost:3000";

// Speech Recognition setup (Chrome / Edge)
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function ChatArea({ conversationId, userId }) {
  const cameraRef = useRef(null);
  const uploadRef = useRef(null);
  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  /* ---------------- LOAD VOICES ---------------- */
  useEffect(() => {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => {
      speechSynthesis.getVoices();
    };
  }, []);

  /* ---------------- UNLOCK AUDIO ---------------- */
  const unlockAudio = () => {
    if (audioUnlocked) return;

    const u = new SpeechSynthesisUtterance("Ready");
    u.volume = 0; // silent but valid
    speechSynthesis.cancel();
    speechSynthesis.speak(u);

    setAudioUnlocked(true);
    console.log("🔓 Audio unlocked");
  };

  /* ---------------- SPEAK ---------------- */
  const speak = (text) => {
    if (!text || !audioUnlocked) return;

    speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 0.85;
    u.volume = 1;

    speechSynthesis.speak(u);
  };

  /* ---------------- SPEECH TO TEXT ---------------- */
  useEffect(() => {
    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onerror = (err) => {
      console.error("Speech recognition error", err);
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    unlockAudio();
    recognitionRef.current?.start();
  };

  /* ---------------- LOAD MESSAGES ---------------- */
  useEffect(() => {
    if (!conversationId) return;

    fetch(`${API}/conversation/messages/${conversationId}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, [conversationId]);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------- SAVE MESSAGE ---------------- */
  const saveMessage = async (role, content) => {
    if (!conversationId) return;

    await fetch(`${API}/message/save`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId, role, content }),
    });
  };

  /* ================= IMAGE UPLOAD + ANALYSIS ================= */
  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file || !conversationId) return;

    const previewUrl = URL.createObjectURL(file);

    // Show image
    setMessages((prev) => [...prev, { role: "image", content: previewUrl }]);
    await saveMessage("image", previewUrl);

    // Show analyzing message
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "Analyzing medicine. Please wait..." },
    ]);

    speak("Analyzing medicine. Please wait.");
    setLoading(true);

    // 🔹 SAMPLE / MOCK ANALYSIS (works without AI)
    const analysisText =
      "This medicine is commonly used to reduce fever and relieve mild pain. Take one tablet after food, twice a day. Do not exceed the recommended dose. Avoid if you have liver problems.";

    // Simulate delay
    setTimeout(async () => {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content: analysisText,
        };
        return copy;
      });

      await saveMessage("assistant", analysisText);
      speak(analysisText);
      setLoading(false);
    }, 1500);

    e.target.value = "";
  };

  /* ---------------- SEND TEXT MESSAGE ---------------- */
  const sendMessage = async () => {
    if (!input.trim() || !conversationId) return;

    const text = input;
    setInput("");

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    await saveMessage("user", text);

    const reply =
      "Please follow the dosage instructions carefully. If you experience side effects, consult a doctor.";

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: reply },
    ]);

    await saveMessage("assistant", reply);
    speak(reply);
  };

  return (
    <div className="chat">
      <div className="chat-messages">
        {messages.map((m, i) =>
          m.role === "image" ? (
            <img key={i} src={m.content} className="preview-img" />
          ) : (
            <div key={i} className={`bubble ${m.role}`}>
              {m.content}
            </div>
          )
        )}
        <div ref={endRef} />
      </div>

      {/* FILE INPUTS */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture
        hidden
        onChange={handleImage}
      />
      <input
        ref={uploadRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleImage}
      />

      {/* CHAT BAR */}
      <div className="chat-input">
        <button onClick={() => { unlockAudio(); cameraRef.current.click(); }}>
          📸
        </button>

        <button onClick={() => { unlockAudio(); uploadRef.current.click(); }}>
          📁
        </button>

        <button onClick={startListening}>
          🎤
        </button>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Speak or type your question..."
        />

        <button onClick={() => { unlockAudio(); sendMessage(); }} disabled={loading}>
          ➤
        </button>
      </div>
    </div>
  );
}

export default ChatArea;
