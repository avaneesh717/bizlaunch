import React from 'react';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  const phoneNumber = '1234567890'; // Placeholder
  const message = 'Hello! I am interested in your services.';

  return (
    <a 
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      className="whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={32} fill="white" />
      <span className="tooltip">Chat with us</span>
    </a>
  );
};

export default FloatingWhatsApp;
