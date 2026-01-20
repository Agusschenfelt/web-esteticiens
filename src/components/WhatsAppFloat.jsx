import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.link/feqdub"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:bg-[#20bd5a] transition-all duration-300 hover:scale-110 group"
      aria-label="Contactar por WhatsApp"
    >
        <span className="absolute right-full mr-4 px-3 py-1 bg-white text-brand-dark text-xs font-semibold rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            ¡Escribinos!
        </span>
      <MessageCircle className="w-8 h-8 text-white fill-current" />
      <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-30"></div>
    </a>
  );
}
