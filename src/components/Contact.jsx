import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <footer className="bg-brand-dark text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div>
                <h2 className="text-4xl font-serif mb-8 text-brand-nude">Contacto</h2>
                <div className="flex flex-col gap-6 text-gray-300 font-light text-lg">
                    <a href="https://maps.app.goo.gl/aJLPgVCRmcymMkBq7" target="_blank" className="flex items-start gap-4 hover:text-white transition-colors">
                        <MapPin className="mt-1 text-brand-nude" />
                        <span>Ayacucho 1230, Piso 6<br/>Recoleta, CABA</span>
                    </a>
                    <div className="flex items-center gap-4">
                        <Phone className="text-brand-nude" />
                        <span>011 5263-3590</span>
                    </div>
                    <a href="https://www.instagram.com/centroesteticiens/" target="_blank" className="flex items-center gap-4 hover:text-white transition-colors">
                        <Instagram className="text-brand-nude" />
                        <span>@centroesteticiens</span>
                    </a>
                </div>
                
                <div className="mt-12">
                    <a 
                      href="https://wa.link/feqdub" 
                      target="_blank" 
                      className="inline-block px-8 py-4 bg-brand-nude text-brand-dark font-sans tracking-widest text-sm uppercase font-semibold hover:bg-white transition-colors"
                    >
                      Consultar por WhatsApp
                    </a>
                </div>
            </div>

            <div className="h-[400px] w-full bg-gray-800 relative grayscale hover:grayscale-0 transition-all duration-700">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.1540960537243!2d-58.39493632349789!3d-34.59124975731383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccb6df2220419%3A0xe5426021f1577907!2sCentro%20Esteticiens!5e0!3m2!1sen!2sar!4v1714900000000!5m2!1sen!2sar" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-light">
            <p>&copy; {new Date().getFullYear()} Centro Esteticiens. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
