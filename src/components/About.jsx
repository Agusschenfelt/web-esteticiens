import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".about-img", {
        scrollTrigger: {
            trigger: ".about-section",
            start: "top 70%",
        },
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });
      gsap.from(".about-text", {
        scrollTrigger: {
            trigger: ".about-section",
            start: "top 70%",
        },
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="about-section py-24 bg-brand-light overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/2 relative about-img">
            <div className="relative z-10 overflow-hidden shadow-2xl">
              {/* Placeholder for clinic interior or doctor portrait */}
              <img 
                src="/foto-profesional.png" 
                alt="Clinic Interior Interior" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-nude/20 rounded-full blur-3xl -z-0"></div>
          </div>

          <div className="w-full lg:w-1/2 about-text">
            <h3 className="text-brand-nude uppercase tracking-widest text-sm font-semibold mb-6">Sobre Nosotros</h3>
            <h2 className="text-4xl lg:text-5xl font-serif text-brand-dark mb-8 leading-tight">
              Más que una clínica, <br/> un espacio de transformación.
            </h2>
            <p className="text-gray-600 text-lg font-light leading-relaxed mb-6">
              En Centro Esteticiens, fusionamos la tecnología médica más avanzada con una visión artística de la belleza.
              Nuestro equipo, liderado por especialistas de alto perfil, entiende que cada paciente es único.
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed mb-10">
              Nos especializamos en otorgar resultados naturales y sofisticados, priorizando siempre la seguridad y 
              la experiencia integral del paciente en un entorno de absoluta privacidad y confort en el corazón de Recoleta.
            </p>
            <div className="flex items-center gap-4">
                <div className="h-px w-20 bg-brand-dark/20"></div>
                <span className="font-serif italic text-xl text-brand-dark">Dra. Mariana Bouvier & Equipo</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
