export default function ChatMessage({ sender, text, image }) {
  return (
    <div className={`message ${sender === "user" ? "user" : "bot"}`}>
      {text && <p>{text}</p>}

      {image && (
        <img
          src={image}
          alt="uploaded"
          style={{
            maxWidth: "220px",
            borderRadius: "8px",
            marginTop: "8px"
          }}
        />
      )}
    </div>
  );
}
