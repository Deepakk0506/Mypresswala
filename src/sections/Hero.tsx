import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const circle1Ref = useRef<HTMLDivElement>(null);
  const circle2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Hero image entrance
      loadTl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.06, x: '-6vw' },
        { opacity: 1, scale: 1, x: 0, duration: 1 },
        0
      );

      // Info card entrance
      loadTl.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.98, x: '6vw' },
        { opacity: 1, scale: 1, x: 0, duration: 1 },
        0.1
      );

      // Headline words animation
      const headlineWords = headlineRef.current?.querySelectorAll('.word');
      if (headlineWords) {
        loadTl.fromTo(
          headlineWords,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.04, duration: 0.6 },
          0.3
        );
      }

      // Body, CTA, trust animation
      loadTl.fromTo(
        [bodyRef.current, ctaRef.current, trustRef.current],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.5 },
        0.5
      );

      // Outline circles
      loadTl.fromTo(
        [circle1Ref.current, circle2Ref.current],
        { scale: 0.7, rotation: -12, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, stagger: 0.1, duration: 0.8 },
        0.4
      );

      // Scroll-driven exit animation (pinned)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([imageRef.current, cardRef.current], { opacity: 1, x: 0, scale: 1 });
            gsap.set([headlineRef.current, bodyRef.current, ctaRef.current, trustRef.current], {
              opacity: 1,
              y: 0,
            });
            gsap.set([circle1Ref.current, circle2Ref.current], { opacity: 1, scale: 1 });
          },
        },
      });

      // Exit animations (70% - 100%)
      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-10vw', scale: 1.04, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [headlineRef.current, bodyRef.current, ctaRef.current, trustRef.current],
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [circle1Ref.current, circle2Ref.current],
        { scale: 1, opacity: 1 },
        { scale: 1.15, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToBook = () => {
    const element = document.getElementById('book-now');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#EAF3FA] overflow-hidden z-10"
    >
      {/* Grain overlay */}
      <div className="absolute inset-0 grain-overlay z-50" />

      {/* Decorative circles */}
      <div
        ref={circle1Ref}
        className="outline-circle w-[10vw] h-[10vw] left-[40vw] top-[62vh] z-0"
      />
      <div
        ref={circle2Ref}
        className="outline-circle w-[6vw] h-[6vw] left-[52vw] top-[8vh] z-0"
      />

      {/* Hero Image */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[18vh] w-[46vw] h-[64vh] rounded-[34px] overflow-hidden shadow-2xl z-10"
      >
        <img
          src="/hero_shirt.jpg"
          alt="Freshly ironed shirt"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info Card */}
      <div
        ref={cardRef}
        className="absolute right-[6vw] top-[18vh] w-[38vw] h-[64vh] bg-white rounded-[34px] shadow-[0_18px_40px_rgba(0,0,0,0.08)] z-20 flex flex-col justify-center px-[8%]"
      >
        {/* Logo */}
        <div className="mb-6 flex items-center gap-3">
          <img 
            src="/logo-icon.png" 
            alt="MyPress Wala" 
            className="h-12 w-auto object-contain"
          />
          <span className="text-[#0066CC] font-semibold uppercase tracking-wider text-sm">
            MyPress Wala
          </span>
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-6">
          <h1 className="text-[clamp(32px,4vw,56px)] font-bold text-[#111111] leading-[1.05]">
            <span className="word inline-block">Freshly</span>{' '}
            <span className="word inline-block">pressed.</span>
            <br />
            <span className="word inline-block">Delivered</span>{' '}
            <span className="word inline-block">to</span>{' '}
            <span className="word inline-block">your</span>{' '}
            <span className="word inline-block">door.</span>
          </h1>
        </div>

        {/* Body */}
        <div ref={bodyRef} className="mb-8">
          <p className="text-[#6B6B6B] text-[clamp(14px,1.1vw,17px)] leading-relaxed max-w-[90%]">
            Book a pickup in seconds. We iron with care and return your clothes
            crisp, folded, and ready to wear.
          </p>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mb-6">
          <button onClick={scrollToBook} className="pill-button group">
            Book a pickup
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Trust line */}
        <div ref={trustRef} className="flex items-center gap-2 text-sm text-[#6B6B6B]">
          <Sparkles className="w-4 h-4 text-[#0066CC]" />
          <span>Free pickup & delivery • Next-day turnaround</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
