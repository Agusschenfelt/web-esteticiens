import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 2.5 // Wait for preloader
      })
      .from(".hero-btn", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.5");

      gsap.to(".hero-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: comp.current,
            start: "top top",
            end: "bottom top",
            scrub: true
        }
      });

    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={comp} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-light">
      {/* Grain Overlay */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-40 mix-blend-overlay" style={{backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")'}}></div>
      
      {/* Background Abstract/Gradient */}
      <div className="hero-bg absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(224,205,190,0.15),transparent_70%)] z-0"></div>
      <div className="hero-bg absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-brand-nude/10 to-transparent z-0"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="hero-text text-brand-dark text-base md:text-xl tracking-[0.4em] font-sans font-medium uppercase mb-6">
          Centro Esteticiens
        </h2>
        <h1 className="hero-text text-5xl md:text-7xl lg:text-9xl font-serif text-brand-dark mb-8 leading-tight tracking-tight">
          Belleza <span className="italic font-light text-brand-nude brightness-90">&</span> Ciencia
        </h1>
        <p className="hero-text max-w-2xl mx-auto text-gray-600 text-lg md:text-xl font-light leading-relaxed mb-12">
          Medicina estética de alto perfil y cirugía plástica avanzada. <br className="hidden md:block"/>
          Donde la excelencia médica se encuentra con el arte.
        </p>
        
        <div className="hero-btn">
            <a 
              href="https://wa.link/feqdub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-brand-dark text-white font-sans tracking-widest text-sm uppercase transition-all duration-300 hover:bg-brand-nude hover:text-white"
            >
              <span className="relative z-10">Agendar Consulta Privada</span>
              <div className="absolute inset-0 border border-brand-dark group-hover:border-brand-nude transform translate-x-1 translate-y-1 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"></div>
            </a>
        </div>
      </div>
    </section>
  );
}
