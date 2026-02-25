import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    text: 'My shirts have never looked this sharp. Pickup was punctual and the app is super simple.',
    author: 'Arjun M.',
    rating: 5,
  },
  {
    id: 2,
    text: 'Finally, a service that treats ethnic wear with care. Highly recommend.',
    author: 'Priya S.',
    rating: 5,
  },
  {
    id: 3,
    text: 'We use the family pack every week. Saves time and the linen smells fresh.',
    author: 'The Rao Family',
    rating: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 70, rotate: -1, opacity: 0 },
            {
              y: 0,
              rotate: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.15,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      // Circle parallax
      gsap.fromTo(
        circleRef.current,
        { y: -30 },
        {
          y: 30,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#EAF3FA] section-padding overflow-hidden"
    >
      {/* Decorative circle */}
      <div
        ref={circleRef}
        className="outline-circle w-[22vw] h-[22vw] right-[5%] top-[30%] opacity-20"
      />

      {/* Header */}
      <div ref={headerRef} className="mb-12">
        <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-4">
          Happy wardrobes
        </h2>
        <p className="text-[#6B6B6B] text-lg max-w-md">
          Real customers, real crisp results.
        </p>
      </div>

      {/* Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="card-white p-7 relative hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)] transition-all duration-300"
          >
            {/* Quote icon */}
            <Quote className="absolute top-6 right-6 w-8 h-8 text-[#0066CC]/20" />

            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-[#0066CC] fill-[#0066CC]"
                />
              ))}
            </div>

            {/* Text */}
            <p className="text-[#111111] mb-6 leading-relaxed">
              "{testimonial.text}"
            </p>

            {/* Author */}
            <p className="font-semibold text-[#0066CC]">— {testimonial.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
