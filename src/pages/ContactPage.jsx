import { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';

const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Vennela+School+of+Nursing,+2,+SH,+Raghavendra+Colony,+Nalgonda,+Telangana+508001&t=&z=15&ie=UTF8&iwloc=&output=embed';
const MAP_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=Vennela+School+of+Nursing,+2,+SH,+Raghavendra+Colony,+Nalgonda,+Telangana+508001';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSent(true);
  };

  return (
    <div className="bg-[#C1C8D0]/45">
      <section className="relative bg-[#C1C8D0]/65 py-14 sm:py-20 border-b border-[#C1C8D0] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border-[28px] border-[#087E10]/20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#8A0C00] text-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            <Phone className="w-4 h-4" />
            Get in Touch
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Contact <span className="font-light text-[#087E10]">Us.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
            Reach out to Vennela School of Nursing for admissions counseling, campus visits, or academic inquiries.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#C1C8D0]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#087E10]/10 text-[#087E10] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Campus Address
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  2, SH, Raghavendra Colony, Nalgonda, Telangana 508001
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#8A0C00] text-white p-6 flex items-start gap-4 shadow-md">
              <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                  Admissions Helpline
                </h2>
                <a href="tel:+919346410606" className="mt-1 block text-sm text-red-50 hover:underline">
                  +91 93464 10606
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#087E10]/10 text-[#087E10] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Official Email
                </h2>
                <p className="mt-1 text-sm text-slate-600">info@vennelaschoolofnursing.edu</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#8A0C00]/10 text-[#8A0C00] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Office Hours
                </h2>
                <p className="mt-1 text-sm text-slate-600">Monday – Saturday, 8:30 AM – 6:00 PM</p>
              </div>
            </div>

            <a
              href="https://wa.me/919346410606"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-extrabold text-slate-900">Send Us a Message</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Have a question about courses, campus facilities, or admissions? Write to us below.
              </p>

              {sent ? (
                <div className="mt-6 rounded-xl bg-[#087E10]/10 border-2 border-[#087E10] p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#087E10] mx-auto" />
                  <h3 className="text-lg font-bold text-slate-900">Message Received</h3>
                  <p className="text-sm text-slate-700">
                    Thank you, <strong>{form.name}</strong>. Our administrative office will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', email: '', phone: '', message: '' });
                    }}
                    className="mt-3 inline-flex items-center justify-center rounded-full bg-[#087E10] text-white text-xs font-semibold px-5 py-2"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cnt-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cnt-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cnt-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cnt-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="cnt-msg"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white font-semibold text-sm px-6 py-3 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Campus Map */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-4 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8A0C00]">
                  Find Us
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Campus Location Map
                </h2>
              </div>
              <a
                href={MAP_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white text-xs font-semibold px-4 py-2 transition-colors w-fit"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="rounded-xl overflow-hidden border border-[#C1C8D0]">
              <iframe
                title="Vennela School of Nursing Campus Map"
                src={MAP_EMBED_URL}
                className="w-full h-72 sm:h-96 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

