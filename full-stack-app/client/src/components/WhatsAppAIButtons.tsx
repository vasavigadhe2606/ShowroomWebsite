import React from "react";

const WhatsAppAIButtons: React.FC = () => {
  return (
    <div className="position-fixed bottom-0 end-0 p-3 d-flex flex-column gap-2">
      <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer">
        <img src="/whatsapp.png" alt="WhatsApp" width="45" height="45" />
      </a>
      <a href="/ai-chat">
        <img src="/ai.png" alt="AI" width="45" height="45" />
      </a>
    </div>
  );
};

export default WhatsAppAIButtons;
