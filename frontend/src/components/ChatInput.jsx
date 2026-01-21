export default function ChatInput({ text, setText, send, voice, upload }) {
  return (
    <div className="chat-input-bar">
      <button className="icon-btn" onClick={upload}>📎</button>
      <button className="icon-btn" onClick={voice}>🎤</button>

      <input
        placeholder="Type a message..."
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === "Enter" && send()}
      />

      <button className="send-btn" onClick={send}>Send</button>
    </div>
  );
}
