"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/our-team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-tactical-midnight/90 border-b border-white/5 shadow-card-shadow backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-10 h-10 overflow-hidden rounded-md border border-white/10 group-hover:border-electric-blue/30 transition-colors">
              <Image
                src="/images/iris-logo.jpeg"
                alt="Iris 337 Logo"
                fill
                className="object-cover scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-xl tracking-wider text-white flex items-center gap-1 group-hover:text-electric-blue transition-colors">
                IRIS 337
              </span>
              <span className="text-[10px] tracking-widest text-metallic-silver/60 -mt-1 uppercase">
                Security Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium tracking-wide transition-colors relative ${
                    isActive
                      ? "text-electric-blue"
                      : "text-metallic-silver/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-electric-blue rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:0595325864"
              className="flex items-center space-x-2 text-sm font-semibold text-metallic-silver hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-security-gold" />
              <span>0595325864</span>
            </a>
            <Button
              asChild
              className="bg-security-blue text-white hover:bg-electric-blue font-semibold tracking-wide transition-all shadow-blue-glow hover:shadow-lg border border-transparent"
            >
              <Link href="/contact">Request Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center space-x-2">
            <a
              href="tel:0595325864"
              className="p-2 text-metallic-silver hover:text-white transition-colors"
              title="Call Us"
            >
              <Phone className="w-5 h-5 text-security-gold" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-metallic-silver hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 top-[72px] bg-tactical-midnight/95 backdrop-blur-lg flex flex-col border-t border-white/5">
          <nav className="flex-1 px-4 py-8 space-y-3">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-lg font-semibold tracking-wide rounded-md transition-colors ${
                    isActive
                      ? "bg-white/5 text-electric-blue border-l-4 border-electric-blue"
                      : "text-metallic-silver hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-6 border-t border-white/5 bg-tactical-black/40 space-y-4">
            <div className="flex items-center justify-between text-metallic-silver">
              <span className="text-xs uppercase tracking-wider">Emergency Hotline</span>
              <a
                href="tel:0595325864"
                className="font-bold text-white flex items-center gap-2 hover:text-security-gold"
              >
                <Phone className="w-4 h-4 text-security-gold" />
                0595325864
              </a>
            </div>
            <Button
              asChild
              className="w-full bg-security-blue text-white hover:bg-electric-blue font-bold text-base py-6 shadow-blue-glow"
            >
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Request Consultation
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
