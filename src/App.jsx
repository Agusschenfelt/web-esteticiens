import React, { useLayoutEffect, useRef } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import WhatsAppFloat from './components/WhatsAppFloat';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import Lenis from 'lenis';

import Preloader from './components/Preloader';


function App() {
  const mainRef = useRef(null);

  useLayoutEffect(() => {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    let ctx = gsap.context(() => {
      // Global animations
    }, mainRef);
    return () => {
        ctx.revert();
        lenis.destroy();
    };
  }, []);

  return (
    <div ref={mainRef} className="antialiased overflow-x-hidden bg-brand-light font-sans">
      <Preloader />
      <Navbar />
      
      <div id="hero">
        <Hero />
      </div>
      
      <div id="services">
        <Services />
      </div>
      
      <div id="about">
        <About />
      </div>
      
      <div id="gallery">
        <Gallery />
      </div>
      
      <div id="reviews">
        <Reviews />
      </div>
      
      <div id="contact">
        <Contact />
      </div>

      <WhatsAppFloat />
    </div>
  );
}

export default App;
