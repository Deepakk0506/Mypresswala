import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Wind, Shield, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: 1,
    text: 'Steam-controlled ironing for every fabric',
    icon: Droplets,
  },
  {
    id: 2,
    text: 'Fragrance-free by default; fresh scent on request',
    icon: Wind,
  },
  {
    id: 3,
    text: 'Hygiene-first: clean surfaces, packed covers',
    icon: Shield,
  },
  {
    id: 4,
    text: 'Damage coverage up to ₹2,000 per order',
    icon: Award,
  },
];

const Quality = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<(HTMLLIElement | null)[]>([]);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        imageRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { x: '8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Features stagger
      featuresRef.current.forEach((feature, index) => {
        if (feature) {
          gsap.fromTo(
            feature,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: feature,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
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
        className="outline-circle w-[10vw] h-[10vw] left-[42vw] top-[65%] opacity-40"
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div
            ref={imageRef}
            className="relative rounded-[34px] overflow-hidden shadow-2xl aspect-[4/3]"
          >
            <img
              src="/quality_folds.jpg"
              alt="Neatly folded linens"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right - Content */}
          <div ref={contentRef}>
            <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-6">
              Handled with care
            </h2>

            <ul className="space-y-5 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <li
                    key={feature.id}
                    ref={(el) => { featuresRef.current[index] = el; }}
                    className="flex items-center gap-4"
                  >
                    <span className="w-3 h-3 bg-[#0066CC] rounded-full flex-shrink-0" />
                    <Icon className="w-5 h-5 text-[#0066CC] flex-shrink-0" />
                    <span className="text-[#111111]">{feature.text}</span>
                  </li>
                );
              })}
            </ul>

            <button
              onClick={() => {
                const element = document.getElementById('book-now');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="pill-button"
            >
              See our standards
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;
