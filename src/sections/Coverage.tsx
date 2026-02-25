import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, CalendarDays } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const areas = [
  'Indiranagar',
  'Koramangala',
  'JP Nagar',
  'Whitefield',
  'MG Road',
];

const timeSlots = [
  { label: 'Morning', time: '8–11 AM' },
  { label: 'Afternoon', time: '12–4 PM' },
  { label: 'Evening', time: '5–8 PM' },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const Coverage = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const daysRef = useRef<(HTMLDivElement | null)[]>([]);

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
            { y: 60, opacity: 0 },
            {
              y: 0,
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

      // Days pills animation
      daysRef.current.forEach((day, index) => {
        if (day) {
          gsap.fromTo(
            day,
            { scale: 0.9, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              delay: index * 0.08,
              scrollTrigger: {
                trigger: day,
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
      id="coverage"
      className="relative w-full bg-[#F7F0FA] section-padding overflow-hidden"
    >
      {/* Header */}
      <div ref={headerRef} className="text-center mb-12">
        <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-4">
          Where we deliver
        </h2>
        <p className="text-[#6B6B6B] text-lg max-w-lg mx-auto">
          Fast pickups across the city. Choose a slot that fits your day.
        </p>
      </div>

      {/* Coverage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
        {/* Areas Card */}
        <div
          ref={(el) => { cardsRef.current[0] = el; }}
          className="card-white p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#0066CC]" />
            </div>
            <h3 className="text-xl font-semibold text-[#111111]">Service Areas</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {areas.map((area) => (
              <span
                key={area}
                className="px-4 py-2 bg-[#EAF3FA] text-[#111111] rounded-full text-sm font-medium"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Schedule Card */}
        <div
          ref={(el) => { cardsRef.current[1] = el; }}
          className="card-white p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#0066CC]" />
            </div>
            <h3 className="text-xl font-semibold text-[#111111]">Time Slots</h3>
          </div>

          <div className="space-y-3">
            {timeSlots.map((slot) => (
              <div
                key={slot.label}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <span className="text-[#111111] font-medium">{slot.label}</span>
                <span className="text-[#6B6B6B]">{slot.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Days Strip */}
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <CalendarDays className="w-5 h-5 text-[#0066CC]" />
          <span className="text-sm font-medium text-[#6B6B6B]">
            Available Monday to Friday
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          {days.map((day, index) => (
            <div
              key={day}
              ref={(el) => { daysRef.current[index] = el; }}
              className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md hover:bg-[#0066CC] hover:text-white transition-all duration-300 cursor-default"
            >
              <span className="font-semibold">{day}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coverage;
