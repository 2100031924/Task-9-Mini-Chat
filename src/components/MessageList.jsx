import { useRef, useEffect } from 'react';
import './MessageList.css';

function MessageList({ messages }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="messages-area">
      {messages.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💬</div>
          <p>No messages yet</p>
          <span>Type a message below to get started!</span>
        </div>
      ) : (
        messages.map((msg, index) => (
          <div key={index} className="message-bubble">
            <div className="message-text">{msg.text}</div>
            <div className="message-time">{formatTime(msg.time)}</div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default MessageList;
