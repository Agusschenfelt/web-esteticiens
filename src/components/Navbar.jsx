import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Tratamientos', href: '#services' },
    { name: 'Nosotros', href: '#about' },
    { name: 'Galería', href: '#gallery' },
    { name: 'Testimonios', href: '#reviews' },
    { name: 'Contacto', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-nude/30">
            <img src="/logo.jpg" alt="Esteticiens Logo" className="w-full h-full object-cover" />
          </div>
          <div className={`flex flex-col ${scrolled ? 'text-brand-dark' : 'text-brand-dark'}`}>
            <span className="font-serif text-lg leading-none tracking-wide font-medium">ESTETICIENS</span>
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-brand-nude">Centro Estético</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm uppercase tracking-widest text-brand-dark/80 hover:text-brand-nude transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.link/feqdub" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-5 py-2 bg-brand-dark text-white text-xs uppercase tracking-widest hover:bg-brand-nude transition-colors"
          >
            Agendar
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-brand-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-light z-40 flex flex-col items-center justify-center transition-transform duration-500 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
                <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-2xl font-serif text-brand-dark hover:text-brand-nude transition-colors"
                >
                {link.name}
                </a>
            ))}
             <a 
            href="https://wa.link/feqdub" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-4 px-8 py-3 bg-brand-dark text-white text-sm uppercase tracking-widest"
          >
            Agendar Cita
          </a>
        </div>
      </div>
    </nav>
  );
}
