import './ChatHeader.css';

function ChatHeader({ messageCount }) {
  return (
    <div className="chat-header">
      <div className="header-avatar">MC</div>
      <div className="header-info">
        <h1>Mini Chat</h1>
        <span className="status-text">Online</span>
      </div>
      <div className="header-badge">{messageCount} messages</div>
    </div>
  );
}

export default ChatHeader;
