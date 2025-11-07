import React, { useState } from 'react';
import Chatbot from './Chatbot';
import '../styles/ChatbotWidget.css';

function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="chatbot-widget-container">
      {isOpen && (
        <div className="chatbot-popup">
          <Chatbot />
        </div>
      )}
      <button className="chatbot-button" onClick={() => setIsOpen(!isOpen)}>
        🤖
      </button>
    </div>
  );
}

export default ChatbotWidget;
