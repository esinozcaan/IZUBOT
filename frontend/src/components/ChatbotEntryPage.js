import React from 'react';
import '../styles/chatbotEntry.css';
import chatbotIcon from '../image/chatbot_icon.png'; // örnek logon

function ChatbotEntryPage({ onStart }) {
  return (
    <div className="chatbot-entry">
      <div className="chatbot-button" onClick={onStart}>
        <img src={chatbotIcon} alt="Chatbot Başlat" />
      </div>
    </div>
  );
}

export default ChatbotEntryPage;
