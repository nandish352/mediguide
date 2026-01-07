import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import getUserId from "./utils/user";
import "./App.css";

const API = "http://localhost:3000";

function App() {
  const userId = getUserId();

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);

  /* ---------- LOAD CONVERSATIONS ---------- */
  const loadConversations = async () => {
    const res = await fetch(`${API}/conversation/${userId}`);
    const data = await res.json();
    setConversations(data);

    if (data.length > 0 && !activeConversationId) {
      setActiveConversationId(data[0]._id);
    }
  };

  /* ---------- CREATE NEW CONVERSATION ---------- */
  const newConversation = async () => {
    const res = await fetch(`${API}/conversation/new`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId })
    });

    const convo = await res.json();
    setConversations(prev => [convo, ...prev]);
    setActiveConversationId(convo._id);
  };

  useEffect(() => {
    loadConversations();
  }, []);

  return (
    <div className="container">
      <Sidebar
        conversations={conversations}
        activeId={activeConversationId}
        onSelect={setActiveConversationId}
        onNew={newConversation}
      />

      <ChatArea
        conversationId={activeConversationId}
        userId={userId}
      />
    </div>
  );
}

export default App;
