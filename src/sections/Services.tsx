import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'Shirts & Blouses',
    description: 'Crisp collars, smooth finishes.',
    image: '/service_shirts.jpg',
  },
  {
    id: 2,
    title: 'Trousers & Skirts',
    description: 'Sharp creases, clean drape.',
    image: '/service_trousers.jpg',
  },
  {
    id: 3,
    title: 'Ethnic Wear',
    description: 'Delicate heat, perfect pleats.',
    image: '/service_ethnic.jpg',
  },
  {
    id: 4,
    title: 'Bedsheets & Linens',
    description: 'Hotel-fresh at home.',
    image: '/service_linen.jpg',
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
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
            { y: 80, rotate: -2, opacity: 0 },
            {
              y: 0,
              rotate: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.1,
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
        { y: -40 },
        {
          y: 40,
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
      id="services"
      className="relative w-full bg-[#EAF3FA] section-padding overflow-hidden"
    >
      {/* Decorative circle */}
      <div
        ref={circleRef}
        className="outline-circle w-[18vw] h-[18vw] -right-[6vw] top-[20%] opacity-30"
      />

      {/* Header */}
      <div ref={headerRef} className="mb-12">
        <span className="eyebrow-pill mb-4 inline-block">Services</span>
        <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-4">
          What we iron
        </h2>
        <p className="text-[#6B6B6B] text-lg max-w-md">
          From daily wear to delicate fabrics—handled with care.
        </p>
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div
            key={service.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="card-white overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)]"
          >
            {/* Image */}
            <div className="h-[240px] overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#111111] mb-2">
                {service.title}
              </h3>
              <p className="text-[#6B6B6B] text-sm">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
