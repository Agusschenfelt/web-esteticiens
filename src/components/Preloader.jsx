import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to(".preloader-text", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.2
      })
      .to(".preloader-line", {
        width: "100%",
        duration: 1.2,
        ease: "power2.inOut"
      }, "-=0.8")
      .to(comp.current, {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
        delay: 0.5,
        onComplete: () => {
            gsap.set(comp.current, { display: "none" });
        }
      });

    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="preloader-wrapper fixed inset-0 z-50 bg-brand-dark text-brand-nude flex items-center justify-center flex-col">
       <div className="overflow-hidden mb-4">
           <h1 className="preloader-text text-5xl md:text-7xl font-serif translate-y-[100%] opacity-0">
               CENTRO
           </h1>
       </div>
       <div className="overflow-hidden">
           <h1 className="preloader-text text-5xl md:text-7xl font-serif translate-y-[100%] opacity-0 italic">
               ESTETICIENS
           </h1>
       </div>
       <div className="preloader-line w-0 h-[1px] bg-brand-nude mt-8"></div>
    </div>
  );
}
