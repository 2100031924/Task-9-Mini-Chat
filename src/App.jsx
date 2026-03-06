import { useState } from 'react';
import './App.css';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';

function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (message.trim() !== '') {
      setMessages([...messages, { text: message, time: new Date() }]);
      setMessage('');
    }
  };

  return (
    <div className="app-wrapper">
      <div className="chat-window">
        <ChatHeader messageCount={messages.length} />
        <MessageList messages={messages} />
        <ChatInput message={message} setMessage={setMessage} onSend={handleSendMessage} />
      </div>
    </div>
  );
}

export default App;
