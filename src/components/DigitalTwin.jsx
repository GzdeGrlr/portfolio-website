import { createContext, useContext, useRef, useState } from "react";
import { FiExternalLink, FiMessageCircle, FiX } from "react-icons/fi";
import { links } from "../data/content";

const ChatContext = createContext(null);

export default function DigitalTwin() {
  const openChat = useContext(ChatContext);
  return (
    <a className="pill twin-link" href={links.twin} target="_blank" rel="noreferrer"
      aria-haspopup="dialog" onClick={openChat}>
      <FiMessageCircle aria-hidden="true" /> Ask my AI twin
    </a>
  );
}

export function DigitalTwinProvider({ children }) {
  const dialog = useRef(null);
  const [chatUrl, setChatUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  function openChat(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
    // Mount once, on the first visit, so reopening preserves the conversation.
    if (!chatUrl) {
      const url = new URL(links.twin);
      url.searchParams.set("__theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
      setChatUrl(url.href);
    }
  }

  return (
    <ChatContext.Provider value={openChat}>
      {children}
      <dialog ref={dialog} className="twin-dialog" aria-label="Chat with Gözde’s AI twin"
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="twin-panel">
          <div className="twin-bar">
            <strong>Gözde’s AI twin</strong>
            <a href={links.twin} target="_blank" rel="noreferrer">
              Open in new tab <FiExternalLink aria-hidden="true" />
            </a>
            <button type="button" className="icon" aria-label="Close chat" onClick={() => dialog.current.close()}>
              <FiX />
            </button>
          </div>
          <div className="twin-content">
            {loading && <p role="status">Connecting to my AI twin…</p>}
            {chatUrl && (
              <iframe src={chatUrl} title="Ask Gözde’s digital twin about her career"
                referrerPolicy="no-referrer" onLoad={() => setLoading(false)} />
            )}
          </div>
        </div>
      </dialog>
    </ChatContext.Provider>
  );
}
