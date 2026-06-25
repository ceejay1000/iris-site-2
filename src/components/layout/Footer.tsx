import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Shield, Check } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-tactical-black border-t border-white/5 text-metallic-silver">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Intro column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-10 h-10 overflow-hidden rounded-md border border-white/10">
                <Image
                  src="/images/iris-logo.jpeg"
                  alt="Iris 337 Logo"
                  fill
                  className="object-cover scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-xl tracking-wider text-white">
                  IRIS 337
                </span>
                <span className="text-[10px] tracking-widest text-metallic-silver/60 -mt-1 uppercase">
                  Security Services
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-metallic-silver/70">
              Guarding Africa with Excellence. We provide premium, professional, and technology-driven protection solutions that inspire confidence and ensure complete peace of mind.
            </p>
            <div className="flex items-center space-x-2 text-xs text-electric-blue font-semibold">
              <Shield className="w-4 h-4 text-security-gold" />
              <span>LICENSED & SECURITY CERTIFIED</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-6 pb-2 border-b border-white/5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-electric-blue" /> Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-electric-blue" /> About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-electric-blue" /> Our Services
                </Link>
              </li>
              <li>
                <Link href="/our-team" className="hover:text-white transition-colors flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-electric-blue" /> Our Team
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-electric-blue" /> Image Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-electric-blue" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-6 pb-2 border-b border-white/5">
              Our Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services#guard" className="hover:text-white transition-colors">
                  Security Guard Services
                </Link>
              </li>
              <li>
                <Link href="/services#cctv-surveillance" className="hover:text-white transition-colors">
                  CCTV Remote Surveillance
                </Link>
              </li>
              <li>
                <Link href="/services#cctv-installation" className="hover:text-white transition-colors">
                  CCTV Camera Installation
                </Link>
              </li>
              <li>
                <Link href="/services#patrol" className="hover:text-white transition-colors">
                  Mobile Patrol Services
                </Link>
              </li>
              <li>
                <Link href="/services#alarm" className="hover:text-white transition-colors">
                  Emergency Alarm Response
                </Link>
              </li>
              <li>
                <Link href="/services#escort" className="hover:text-white transition-colors">
                  Escort & Close Protection
                </Link>
              </li>
              <li>
                <Link href="/services#event" className="hover:text-white transition-colors">
                  Event Security Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-6">
            <h4 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-2 pb-2 border-b border-white/5">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                <span className="text-metallic-silver/80">
                  Accra, Ghana <br />
                  <span className="text-xs text-metallic-silver/50">(Exact address to be updated)</span>
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-security-gold shrink-0" />
                <a href="tel:0595325864" className="hover:text-white transition-colors font-bold text-white">
                  0595325864
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-electric-blue shrink-0" />
                <a href="mailto:info@iris337security.com" className="hover:text-white transition-colors">
                  info@iris337security.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright bar */}
      <div className="border-t border-white/5 bg-tactical-black/60 py-6 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left text-metallic-silver/60">
            © {new Date().getFullYear()} IRIS 337 Security Services Ltd. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-6 text-metallic-silver/60">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
