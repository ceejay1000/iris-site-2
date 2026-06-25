import { Phone, Mail, MapPin, MessageSquare, Clock, Shield } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationForm from "@/components/forms/ConsultationForm";

export const metadata = {
  title: "Contact Us | Iris 337 Security Services",
  description:
    "Get in touch with Iris 337 Security Services Ltd. Request a quote, schedule a site assessment, or contact our 24/7 security dispatch operations.",
};

export default function Contact() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Header Hero */}
        <section className="bg-tactical-navy py-20 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-electric-blue/5 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-black tracking-tight text-white uppercase">
              Contact Command Center
            </h1>
            <p className="text-base sm:text-lg text-metallic-silver/80 max-w-2xl mx-auto">
              Reach our dispatch coordinators, schedule security audits, or request guard deployment.
            </p>
          </div>
        </section>

        {/* Contact Info & Form Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              {/* Left Side: Contact details */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                    <Shield className="w-3.5 h-3.5 text-security-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                      Operational Coordinates
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold uppercase text-white">
                    Direct Contact Lines
                  </h2>
                  <p className="text-metallic-silver/70 text-sm leading-relaxed">
                    Our central security command center coordinates deployments and alarms 24 hours a day, 365 days a year. Contact us directly for immediate service.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Phone card */}
                  <div className="bg-tactical-navy border border-white/5 p-5 rounded-lg flex items-start space-x-4">
                    <div className="w-10 h-10 bg-security-gold/10 rounded-lg border border-security-gold/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-security-gold" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wide">
                        Operations & Dispatch Hotline
                      </h4>
                      <a href="tel:0595325864" className="font-bold text-white hover:text-security-gold transition-colors text-lg">
                        0595325864
                      </a>
                      <p className="text-[10px] text-metallic-silver/40 uppercase">Active 24/7/365</p>
                    </div>
                  </div>

                  {/* WhatsApp Card */}
                  <div className="bg-tactical-navy border border-white/5 p-5 rounded-lg flex items-start space-x-4">
                    <div className="w-10 h-10 bg-electric-blue/10 rounded-lg border border-electric-blue/20 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-electric-blue" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wide">
                        WhatsApp Active Support
                      </h4>
                      <a
                        href="https://wa.me/233595325864"
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-white hover:text-electric-blue transition-colors text-lg"
                      >
                        +233 59 532 5864
                      </a>
                      <p className="text-[10px] text-metallic-silver/40 uppercase">Replies within 15 mins</p>
                    </div>
                  </div>

                  {/* Email Card */}
                  <div className="bg-tactical-navy border border-white/5 p-5 rounded-lg flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-metallic-silver" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wide">
                        Administrative Email
                      </h4>
                      <a href="mailto:info@iris337security.com" className="font-bold text-white hover:text-white transition-colors text-lg break-all">
                        info@iris337security.com
                      </a>
                      <p className="text-[10px] text-metallic-silver/40 uppercase">Response within 1 business day</p>
                    </div>
                  </div>

                  {/* Address Card */}
                  <div className="bg-tactical-navy border border-white/5 p-5 rounded-lg flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-metallic-silver" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wide">
                        Office Coordinates
                      </h4>
                      <p className="font-bold text-white text-sm">
                        Accra, Ghana
                      </p>
                      <p className="text-[10px] text-metallic-silver/40 uppercase">Exact office address to be updated</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Consultation Form */}
              <div className="lg:col-span-7">
                <ConsultationForm />
              </div>
            </div>
          </div>
        </section>

        {/* Map Embed Section */}
        <section className="bg-tactical-black border-t border-white/5">
          <div className="w-full h-96 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d127066.25700810793!2d-0.259201995818967!3d5.591244093952541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map of Accra, Ghana"
            ></iframe>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
