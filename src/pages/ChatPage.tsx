import { useEffect, useState } from 'react';
import { api } from '../services/api';

type Message = {
  id: string;
  author: string;
  content: string;
  createdAt: string;
};

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const response = await api.get<Message[]>('/chat/messages');
        setMessages(response.data);
      } catch (err) {
        setError('Failed to load messages');
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;
    try {
      const response = await api.post<Message>('/chat/messages', { content: text });
      setMessages(prev => [response.data, ...prev]);
      setText('');
    } catch (err) {
      setError('Failed to send message');
    }
  };

  return (
    <div className="page">
      <h1>Chat</h1>
      {loading && <div className="card">Loading...</div>}
      {error && <div className="card error">{error}</div>}
      <div className="chat-box">
        <div className="chat-input">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
        <div className="messages">
          {messages.map(m => (
            <div key={m.id} className="message">
              <div className="message-header">
                <span className="author">{m.author}</span>
                <span className="muted">{new Date(m.createdAt).toLocaleString()}</span>
              </div>
              <div>{m.content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatPage;


