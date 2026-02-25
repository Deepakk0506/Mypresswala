import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const itemTypes = [
  { value: '', label: 'Select item type' },
  { value: 'shirts', label: 'Shirts & Blouses' },
  { value: 'trousers', label: 'Trousers & Skirts' },
  { value: 'ethnic', label: 'Ethnic Wear' },
  { value: 'linens', label: 'Bedsheets & Linens' },
  { value: 'mixed', label: 'Mixed Items' },
];

const BookNow = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    itemType: '',
    quantity: 1,
    date: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(
        leftRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Form card animation
      gsap.fromTo(
        formRef.current,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Button float animation
      gsap.to(buttonRef.current, {
        y: -4,
        duration: 1.3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        address: '',
        itemType: '',
        quantity: 1,
        date: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      ref={sectionRef}
      id="book-now"
      className="relative w-full bg-[#EAF3FA] section-padding overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Info */}
          <div ref={leftRef} className="lg:sticky lg:top-32">
            <h2 className="text-[clamp(34px,4.2vw,56px)] font-bold text-[#111111] mb-4">
              Ready for crisp?
            </h2>
            <p className="text-[#6B6B6B] text-lg mb-8">
              Book now. We'll confirm your slot in minutes.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#0066CC]" />
                </div>
                <div>
                  <p className="text-sm text-[#6B6B6B]">Email us</p>
                  <p className="text-[#111111] font-medium">hello@mypresswala.in</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#0066CC]" />
                </div>
                <div>
                  <p className="text-sm text-[#6B6B6B]">Call us</p>
                  <p className="text-[#111111] font-medium">+91 80-1234-5678</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#0066CC]" />
                </div>
                <div>
                  <p className="text-sm text-[#6B6B6B]">Working hours</p>
                  <p className="text-[#111111] font-medium">Mon–Sat • 8am–8pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={formRef} className="card-white p-8">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="w-16 h-16 text-[#0066CC] mb-4" />
                <h3 className="text-2xl font-semibold text-[#111111] mb-2">
                  Booking received!
                </h3>
                <p className="text-[#6B6B6B]">
                  We'll confirm your slot within 30 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-2">
                    Your name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-2">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20 outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-2">
                    Pickup address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20 outline-none transition-all resize-none"
                    placeholder="Enter your full address"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#111111] mb-2">
                      Item type
                    </label>
                    <select
                      name="itemType"
                      value={formData.itemType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20 outline-none transition-all bg-white"
                    >
                      {itemTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#111111] mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      min={1}
                      max={50}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-2">
                    Preferred date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20 outline-none transition-all"
                  />
                </div>

                <button
                  ref={buttonRef}
                  type="submit"
                  className="w-full py-4 bg-[#0066CC] text-white rounded-full font-medium flex items-center justify-center gap-2 hover:bg-[#0052A3] transition-colors duration-300"
                >
                  <Send className="w-4 h-4" />
                  Confirm booking
                </button>

                <p className="text-xs text-[#6B6B6B] text-center">
                  By booking, you agree to our Terms & Privacy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookNow;
