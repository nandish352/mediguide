import { useEffect, useState } from "react";
import api from "../api";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

export default function Chat() {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [history, setHistory] = useState([]);

    /* Load history on page load */
    useEffect(() => {
        api.get("/history")
            .then(res => {
                console.log("History from backend:", res.data); // DEBUG

                if (res.data && res.data.length > 0) {
                    setHistory(res.data);

                    // load full conversation into chat
                    const formatted = res.data.flatMap(h => [
                        { sender: "user", text: h.question },
                        { sender: "bot", text: h.answer }
                    ]);

                    setMessages(formatted);
                } else {
                    setHistory([]);
                }
            })
            .catch(() => setHistory([]));
    }, []);



    /* Load selected history into chat */
    const loadHistory = item => {
        setMessages([
            { sender: "user", text: item.question },
            { sender: "bot", text: item.answer }
        ]);
    };

    /* Send text message */
    const send = async () => {
        if (!text.trim()) return;

        setMessages(m => [...m, { sender: "user", text }]);

        const res = await api.post("/chat", { question: text });

        setMessages(m => [...m, { sender: "bot", text: res.data.answer }]);
        setText("");
    };

    /* Voice input */
    const voice = () => {
        const rec = new window.webkitSpeechRecognition();
        rec.onresult = e => setText(e.results[0][0].transcript);
        rec.start();
    };

    /* Image upload */
    const upload = () => {
        document.getElementById("fileInput").click();
    };

    const handleFile = async e => {
        const file = e.target.files[0];
        if (!file) return;

        const form = new FormData();
        form.append("image", file);

        const res = await api.post("/upload", form);

        setMessages(m => [
            ...m,
            {
                sender: "user",
                image: `http://localhost:5000/${res.data.path}`
            }
        ]);
    };

    return (
        <div className="app">
            {/* SIDEBAR */}
            <div className="sidebar">
                <h3>History</h3>

                {history.length === 0 ? (
                    <p style={{ opacity: 0.6 }}>No history</p>
                ) : (
                    history.map((h, i) => (
                        <div
                            key={i}
                            className="history-item"
                            onClick={() =>
                                setMessages([
                                    { sender: "user", text: h.question },
                                    { sender: "bot", text: h.answer }
                                ])
                            }
                        >
                            {h.question.slice(0, 30)}...
                        </div>
                    ))
                )}


                {history.map((h, i) => (
                    <div
                        key={i}
                        className="history-item"
                        onClick={() => loadHistory(h)}
                    >
                        {h.question.slice(0, 30)}...
                    </div>
                ))}
            </div>

            {/* CHAT AREA */}
            <div className="chat-section">
                <div className="chat-messages">
                    {messages.length === 0 && (
                        <p style={{ opacity: 0.6 }}>Start a conversation…</p>
                    )}

                    {messages.map((m, i) => (
                        <ChatMessage key={i} {...m} />
                    ))}
                </div>

                <ChatInput
                    text={text}
                    setText={setText}
                    send={send}
                    voice={voice}
                    upload={upload}
                />

                <input
                    type="file"
                    id="fileInput"
                    hidden
                    onChange={handleFile}
                />
            </div>
        </div>
    );
}
