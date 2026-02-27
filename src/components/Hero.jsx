import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Intro animation - headline
      gsap.from(".letter", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.05,
      });

      // Intro animation - stats
      gsap.from(".stat", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        stagger: 0.2,
        ease: "power2.out",
      });

      // Scroll Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=2000",
          scrub: 2,
          pin: true,
        },
      });

      // Background zoom
      tl.to(".bg-layer", {
        scale: 1.2,
      }, 0);

      // Huge background text moves slowly
      tl.to(".bg-text", {
        y: -300,
        opacity: 0.15,
      }, 0);

      // Headline fades and moves up
      tl.to(".headline", {
        y: -150,
        opacity: 0.3,
      }, 0);

      // Stats drift downward slightly
      tl.to(".stat", {
        y: 100,
        opacity: 0.2,
        stagger: 0.1,
      }, 0);

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const text = "WELCOME ITZFIZZ".split("");

  return (
    <section
      ref={heroRef}
      className="h-screen relative flex flex-col justify-center items-center overflow-hidden bg-black"
    >
      {/* Background Gradient Layer */}
      <div className="bg-layer absolute inset-0 bg-gradient-to-b from-purple-900 via-black to-black z-0" />

      {/* Huge Floating Background Text */}
      <div className="bg-text absolute text-[15vw] font-bold text-white opacity-5 whitespace-nowrap z-0">
        SCROLL EXPERIENCE
      </div>

      {/* Main Headline */}
      <div className="headline z-10 text-6xl md:text-8xl font-light tracking-[0.6em] flex flex-wrap justify-center">
        {text.map((char, i) => (
          <span key={i} className="letter inline-block">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="flex gap-10 mt-16 text-center z-10">
        <div className="stat">
          <h3 className="text-3xl font-semibold">120%</h3>
          <p className="text-sm text-gray-400">Growth Rate</p>
        </div>
        <div className="stat">
          <h3 className="text-3xl font-semibold">98%</h3>
          <p className="text-sm text-gray-400">Client Satisfaction</p>
        </div>
        <div className="stat">
          <h3 className="text-3xl font-semibold">250+</h3>
          <p className="text-sm text-gray-400">Projects Delivered</p>
        </div>
      </div>
    </section>
  );
}