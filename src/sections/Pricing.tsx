import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    id: 1,
    name: 'Pay per item',
    price: null,
    items: ['Shirts ₹40', 'Trousers ₹50', 'Sarees ₹80'],
    description: 'Perfect for occasional needs',
    featured: false,
  },
  {
    id: 2,
    name: 'Weekly bundle',
    price: '₹549',
    items: ['Up to 15 items', 'Free pickup & delivery', 'Priority scheduling'],
    description: 'Best for regular users',
    featured: true,
  },
  {
    id: 3,
    name: 'Family pack',
    price: '₹999',
    items: ['Up to 30 items', 'Free pickup & delivery', 'Same-day option'],
    description: 'Ideal for families',
    featured: false,
  },
];

const Pricing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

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
          const isCenter = index === 1;
          gsap.fromTo(
            card,
            isCenter
              ? { y: 60, scale: 0.96, opacity: 0 }
              : { x: index === 0 ? '-6vw' : '6vw', opacity: 0 },
            {
              y: 0,
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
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
      id="pricing"
      className="relative w-full bg-[#EAF3FA] section-padding overflow-hidden"
    >
      {/* Header */}
      <div ref={headerRef} className="text-center mb-12">
        <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-4">
          Simple pricing
        </h2>
        <p className="text-[#6B6B6B] text-lg max-w-lg mx-auto">
          Pay per item or pick a bundle—no hidden fees.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={plan.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            className={`relative card-white p-8 flex flex-col transition-all duration-300 hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)] ${
              plan.featured ? 'border-t-4 border-[#0066CC] md:-mt-4 md:mb-4' : ''
            } ${selectedPlan === plan.id ? 'ring-2 ring-[#0066CC]' : ''}`}
          >
            {/* Featured badge */}
            {plan.featured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#0066CC] text-white text-xs font-semibold rounded-full">
                  <Star className="w-3 h-3" />
                  Popular
                </span>
              </div>
            )}

            {/* Plan name */}
            <h3 className="text-xl font-semibold text-[#111111] mb-2">
              {plan.name}
            </h3>

            {/* Price */}
            <div className="mb-4">
              {plan.price ? (
                <span className="text-4xl font-bold text-[#0066CC]">
                  {plan.price}
                </span>
              ) : (
                <span className="text-2xl font-bold text-[#0066CC]">
                  Flexible
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-[#6B6B6B] text-sm mb-6">{plan.description}</p>

            {/* Features */}
            <ul className="space-y-3 mb-8 flex-grow">
              {plan.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#111111]">
                  <Check className="w-5 h-5 text-[#0066CC] flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              onClick={() => {
                setSelectedPlan(plan.id);
                scrollToBook();
              }}
              className={`w-full py-3 rounded-full font-medium transition-all duration-300 ${
                plan.featured
                  ? 'bg-[#0066CC] text-white hover:bg-[#0052A3]'
                  : 'bg-[#0066CC]/10 text-[#0066CC] hover:bg-[#0066CC] hover:text-white'
              }`}
            >
              Select plan
            </button>
          </div>
        ))}
      </div>

      {/* Mini calculator */}
      <div className="mt-12 text-center">
        <p className="text-[#6B6B6B] text-sm">
          <span className="font-medium text-[#111111]">Quick estimate:</span> 5
          shirts × ₹40 ={' '}
          <span className="font-bold text-[#0066CC]">₹200</span>
        </p>
      </div>
    </section>
  );
};

export default Pricing;
