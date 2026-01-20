import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
    // Placeholder architecture/clinic shots
    const images = [
        "/foto1.png",
        "/foto2.png",
        "/foto3.png", 
        "/foto4.png",
        "/foto5.png"
    ];

    const comp = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".gallery-img", {
                scrollTrigger: { trigger: "#gallery-grid", start: "top 80%" },
                y: 30, opacity: 0, duration: 0.8, stagger: 0.2
            });
        }, comp);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={comp} className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-serif text-brand-dark text-center mb-16">Nuestros Espacios</h2>
                <div id="gallery-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 auto-rows-[300px]">
                    <div className="gallery-img relative overflow-hidden row-span-1 md:row-span-2 rounded-sm">
                        <img src={images[0]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Clinic Area" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 md:gap-8 h-full">
                         <div className="gallery-img relative overflow-hidden rounded-sm h-[300px] md:h-auto">
                            <img src={images[1]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Treatment Room" />
                        </div>
                         <div className="gallery-img relative overflow-hidden rounded-sm h-[300px] md:h-auto">
                            <img src={images[2]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Detail" />
                        </div>
                        <div className="gallery-img relative overflow-hidden rounded-sm h-[300px] md:h-auto">
                            <img src={images[3]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Lobby" />
                        </div>
                        <div className="gallery-img relative overflow-hidden rounded-sm h-[300px] md:h-auto">
                            <img src={images[4]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Interior" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
