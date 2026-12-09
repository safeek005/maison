import React, { useState } from 'react';
import { Mail, MapPin, ArrowUpRight, MessageCircle, ChevronDown } from 'lucide-react';
import { useUI } from '../context/UIContext';

const faqs = [
  {
    q: 'Is MAISON an active store or a demonstration platform?',
    a: 'MAISON is a fictional luxury fashion house built by SEVONA Digital Studio as a live flagship e-commerce demonstration. No real orders or payments are processed.',
  },
  {
    q: 'How does complimentary shipping work in this demonstration?',
    a: 'All demonstration orders of ₹5,000 and above qualify for complimentary express courier delivery. Orders below ₹5,000 reflect a standard ₹250 shipping calculation.',
  },
  {
    q: 'How should I select my size across tailored and streetwear pieces?',
    a: 'Tailored jackets and trousers follow standard European/International sizing. Streetwear hoodies and tees feature an intentional relaxed drop-shoulder cut. Consult the Size Guide on any product page.',
  },
  {
    q: 'Do my bag and wishlist stay saved if I refresh the browser?',
    a: 'Yes. Both your Shopping Bag and Wishlist persist automatically in browser localStorage across refreshes and page navigation.',
  },
];

export const ContactPage: React.FC = () => {
  const { showToast } = useUI();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Client Concierge');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      showToast('Please complete all required inquiry fields.');
      return;
    }
    setSubmitted(true);
    showToast('Your inquiry has been logged (Demo).');
  };

  return (
    <div className="pt-20 md:pt-24">
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-14 md:py-20">
        <div className="max-w-2xl space-y-4 pb-12 border-b border-[#D9D1C5]">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
            Client Concierge &amp; Inquiries
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#171717]">
            CONTACT US
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#81796F]">
            Private styling appointments, sizing consultations, and agency inquiries for
            SEVONA&rsquo;s MAISON flagship demonstration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 py-14">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="h-4 w-4 mt-1 text-[#81796F]" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.22em] text-[#81796F]">
                    Concierge Email (Demo)
                  </h2>
                  <p className="mt-1 font-serif text-xl text-[#171717]">
                    concierge@maison-demo.sevona.studio
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageCircle className="h-4 w-4 mt-1 text-[#81796F]" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.22em] text-[#81796F]">
                    WhatsApp Concierge (Demo Number)
                  </h2>
                  <p className="mt-1 font-serif text-xl text-[#171717]">
                    +91 00000 00000 (Demonstration)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ArrowUpRight className="h-4 w-4 mt-1 text-[#81796F]" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.22em] text-[#81796F]">
                    Social Archive
                  </h2>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block font-serif text-xl text-[#171717] hover:underline"
                  >
                    @maison.atelier (Demo Handle)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-4 w-4 mt-1 text-[#81796F]" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.22em] text-[#81796F]">
                    Digital Flagship Studio
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#81796F]">
                    Designed &amp; Engineered by SEVONA &middot; Live E-commerce Showcase
                    (Mon&ndash;Sat, 10:00&ndash;19:00 IST)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF]/70 border border-[#D9D1C5] p-8 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#81796F]">
                  Dispatch Received
                </p>
                <h2 className="font-serif text-3xl text-[#171717]">
                  Thank you, {name}.
                </h2>
                <p className="mx-auto max-w-md text-sm text-[#81796F]">
                  Your message has been captured in this demonstration session. No external
                  email was transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-4 bg-[#171717] px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F5F3EE]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-serif text-2xl text-[#171717]">Send an Inquiry</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border-b border-[#D9D1C5] bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border-b border-[#D9D1C5] bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-2"
                  >
                    Department
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border-b border-[#D9D1C5] bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  >
                    <option value="Client Concierge">Client Concierge</option>
                    <option value="Sizing & Fit">Sizing &amp; Fit Advice</option>
                    <option value="Private Showroom">Private Appointment (Demo)</option>
                    <option value="SEVONA Agency">SEVONA Agency Partnership</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-[#D9D1C5] bg-transparent p-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#171717] px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
                >
                  Submit Inquiry (Demo)
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" className="pt-12 border-t border-[#D9D1C5] max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
            Customer Service
          </p>
          <h2 className="mt-2 mb-8 font-serif text-3xl sm:text-4xl text-[#171717]">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#D9D1C5]">
            {faqs.map((item, idx) => (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  className="flex w-full items-center justify-between text-left gap-4"
                >
                  <span className="font-serif text-xl text-[#171717]">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#81796F] transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="mt-3 text-sm leading-relaxed text-[#81796F]">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
