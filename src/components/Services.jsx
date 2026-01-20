import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Syringe, Scissors, Sun, Heart, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Cirugía Plástica",
    desc: "Implantes mamarios, reducción, lipoescultura y procedimientos faciales de alta complejidad.",
    icon: <Scissors className="w-8 h-8 text-brand-nude" />
  },
  {
    title: "Láser CO2",
    desc: "Rejuvenecimiento profundo, tratamiento de cicatrices y eliminación de imperfecciones.",
    icon: <Sun className="w-8 h-8 text-brand-nude" />
  },
  {
    title: "Inyectables",
    desc: "Botox, Mesoterapia Francesa y Rellenos para una armonización facial natural.",
    icon: <Syringe className="w-8 h-8 text-brand-nude" />
  },
  {
    title: "Bioestimulación",
    desc: "Tratamientos avanzados con Profhilo y Radiesse para regenerar colágeno y tensar.",
    icon: <Sparkles className="w-8 h-8 text-brand-nude" />
  },
  {
    title: "Tensado Vaginal",
    desc: "Tecnología láser para el bienestar íntimo, recuperación post-parto y estética.",
    icon: <Heart className="w-8 h-8 text-brand-nude" />
  },
  {
    title: "Tratamientos Corporales",
    desc: "Masajes post-quirúrgicos y aparatología para el contorno corporal.",
    icon: <User className="w-8 h-8 text-brand-nude" />
  }
];

export default function Services() {
    const comp = useRef(null);
  
    useLayoutEffect(() => {
      let ctx = gsap.context(() => {
        gsap.from(".service-card", {
          scrollTrigger: {
            trigger: "#services-grid",
            start: "top 80%",
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out"
        });
      }, comp);
      return () => ctx.revert();
    }, []);

  return (
    <section ref={comp} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h3 className="text-brand-nude uppercase tracking-widest text-sm font-semibold mb-4">Nuestros Tratamientos</h3>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">Excelencia en Cada Detalle</h2>
        </div>

        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-brand-dark/10">
          {services.map((service, index) => (
            <div key={index} className="service-card group p-12 border-r border-b border-brand-dark/10 hover:bg-white transition-colors duration-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-4xl text-brand-nude font-serif italic">{index + 1}</span>
              </div>
              
              <div className="mb-8 w-12 h-12 flex items-center justify-center text-brand-dark group-hover:text-brand-nude transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif text-brand-dark mb-4">{service.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
