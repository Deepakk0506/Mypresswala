import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Truck, PackageCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'Book',
    description: 'Choose a time slot that works for you.',
    icon: Calendar,
  },
  {
    id: 2,
    title: 'Pickup',
    description: 'We collect from your doorstep—no waiting.',
    icon: Truck,
  },
  {
    id: 3,
    title: 'Delivery',
    description: 'Crisp clothes returned, ready to wear.',
    icon: PackageCheck,
  },
];

const HowItWorks = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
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
            { x: '10vw', rotate: 1.5, opacity: 0 },
            {
              x: 0,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative w-full bg-[#F7F0FA] section-padding overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Header */}
          <div ref={headerRef} className="lg:sticky lg:top-32">
            <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-4">
              How it works
            </h2>
            <p className="text-[#6B6B6B] text-lg max-w-sm">
              Three simple steps to a neater wardrobe.
            </p>
          </div>

          {/* Right Column - Steps */}
          <div className="flex flex-col gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  ref={(el) => { cardsRef.current[index] = el; }}
                  className="relative card-white p-8 overflow-hidden group hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)] transition-all duration-300"
                >
                  {/* Large step number background */}
                  <span className="absolute -right-4 -bottom-8 text-[180px] font-bold text-[#0066CC] opacity-[0.08] leading-none select-none">
                    {step.id}
                  </span>

                  <div className="relative z-10 flex items-start gap-5">
                    {/* Icon */}
                    <div className="w-14 h-14 bg-[#0066CC]/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#0066CC] group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#0066CC] group-hover:text-white transition-colors" />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-2xl font-semibold text-[#111111] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[#6B6B6B]">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
