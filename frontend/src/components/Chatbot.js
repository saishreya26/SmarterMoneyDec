import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';

function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! Ask me anything. 💬" }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');

    try {
      const res = await axios.post('http://localhost:5000/api/chat', {
        message: input,
        messages: messages
      });

      setMessages([...newMessages, { role: 'assistant', content: res.data.message }]);
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: `❌ Error: ${err.message}` }]);
    }
  };

  return (
    // Inside return()
    <div className="chat-window-container">
      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-msg ${msg.role}`}>
            <strong>{msg.role === 'user' ? 'You' : 'Bot'}:</strong> {msg.content}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chatbot;