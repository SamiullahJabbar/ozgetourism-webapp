'use client';
import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  fullName: string;
  contactNumber: string;
  email: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  contactNumber?: string;
  email?: string;
  details?: string;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    contactNumber: '',
    email: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.details.trim()) newErrors.details = 'Please describe your adventure';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Mock submit handler — connect to email/Resend backend here
    await new Promise((r) => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full bg-input border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all duration-200 ${
      errors[field]
        ? 'border-red-500/60 focus:ring-red-500/30'
        : 'border-border focus:border-accent/50'
    }`;

  return (
    <section id="book" className="section-padding" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
          {/* Left: Info */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-24px)',
              transition:
                'opacity 0.8s cubic-bezier(0.25,1,0.5,1), transform 0.8s cubic-bezier(0.25,1,0.5,1)',
            }}
          >
            <span className="text-xs font-medium text-accent tracking-widest uppercase">
              Start Your Journey
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2 mb-5 leading-tight">
              Book an Adventure <span className="text-gradient-gold">With Us</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8">
              Book adventures of any kind across all over Central Asia for yourself, your family
              members, guests, or your organization. All you need to do is let us know the type of
              adventure, the specific date, and any other requirements you might have — and we will
              take care of everything from A to Z.
            </p>

            {/* Bold Promise */}
            <div className="glass-card-warm rounded-2xl p-5 sm:p-6 mb-6 sm:mb-8 border border-accent/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                  <Icon name="ShieldCheckIcon" size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg text-foreground mb-1">
                    Our Bold Promise
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <span className="text-accent font-semibold">100% full refund</span> if you
                    don&apos;t genuinely enjoy your adventure. No questions asked. No fine print.
                    Your satisfaction is our only metric.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-3">
              {[
                { icon: 'PhoneIcon', label: 'WhatsApp / Telegram', value: '+7 775 714 53 27' },
                { icon: 'EnvelopeIcon', label: 'Email', value: 'info@ozgetourism.com' },
                { icon: 'ClockIcon', label: 'Availability', value: '24/7 — Always On' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/30 flex items-center justify-center shrink-0">
                    <Icon
                      name={item.icon as Parameters<typeof Icon>[0]['name']}
                      size={16}
                      className="text-muted-foreground"
                    />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                    <div className="text-sm font-medium text-foreground">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(24px)',
              transition:
                'opacity 0.8s cubic-bezier(0.25,1,0.5,1) 0.2s, transform 0.8s cubic-bezier(0.25,1,0.5,1) 0.2s',
            }}
          >
            {submitted ? (
              <div className="glass-card rounded-2xl p-8 sm:p-10 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center animate-scale-in">
                  <Icon name="CheckCircleIcon" size={32} className="text-accent" />
                </div>
                <h3 className="font-display text-2xl text-foreground">Adventure Booked!</h3>
                <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                  We&apos;ve received your request and will contact you within 2 hours. Get ready
                  for an unforgettable Central Asia experience!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: '', contactNumber: '', email: '', details: '' });
                  }}
                  className="btn-primary px-6 py-2.5 text-sm font-semibold mt-2"
                >
                  Book Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
              >
                <h3 className="font-display text-xl text-foreground mb-1">
                  Tell Us About Your Dream Adventure
                </h3>

                {/* Full Name */}
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="fullName"
                  >
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass('fullName')}
                    autoComplete="name"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Contact Number */}
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="contactNumber"
                  >
                    Contact Number (WhatsApp/Telegram) <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    className={inputClass('contactNumber')}
                    autoComplete="tel"
                  />
                  {errors.contactNumber && (
                    <p className="text-xs text-red-400 mt-1">{errors.contactNumber}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="email"
                  >
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                    autoComplete="email"
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>

                {/* Details */}
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="details"
                  >
                    Details of the Adventure You Are Requesting{' '}
                    <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Please share detailed information about the adventure you are requesting, including the type of adventure, preferred date(s), number of participants, destination (if any), and any special requirements..."
                    className={`${inputClass('details')} resize-none`}
                  />
                  {errors.details && <p className="text-xs text-red-400 mt-1">{errors.details}</p>}
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    How would you prefer to be contacted?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['WhatsApp', 'Telegram', 'Email'].map((method) => (
                      <label
                        key={method}
                        className="glass-card px-4 py-2 rounded-lg text-sm cursor-pointer hover:border-accent/40 transition-all inline-flex items-center gap-2"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-border text-accent focus:ring-accent/50"
                        />
                        <span className="text-foreground">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-3.5 text-base font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Icon name="PaperAirplaneIcon" size={18} />
                      Book My Adventure
                    </>
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  We respond within 2 hours. Your data is never shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
