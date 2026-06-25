import Image from "next/image";
import Link from "next/link";
import { Shield, Target, Compass, Award, UserCheck, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "About Us | Iris 337 Security Services",
  description:
    "Discover the history, leadership, vision, and core values of Iris 337 Security Services, Africa's premier partner for corporate and physical security.",
};

export default function About() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Header Hero */}
        <section className="bg-tactical-navy py-20 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-electric-blue/5 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-black tracking-tight text-white uppercase">
              About Iris 337
            </h1>
            <p className="text-base sm:text-lg text-metallic-silver/80 max-w-2xl mx-auto">
              Learn about our origin, our commitment to elite standards, and the tactical leadership securing assets across Africa.
            </p>
          </div>
        </section>

        {/* Company Origin & Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3 py-1">
                  <Shield className="w-3.5 h-3.5 text-electric-blue" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-electric-blue">
                    Our Origin
                  </span>
                </div>
                <h2 className="text-3xl font-heading font-extrabold uppercase text-white">
                  Guarding Africa with Excellence
                </h2>
                <p className="text-metallic-silver/80 text-sm sm:text-base leading-relaxed">
                  Founded with a vision to raise the bar for security services, IRIS 337 Security Services Ltd was established to offer more than standard gatekeeping. We realized that corporate organizations, financial institutions, and critical infrastructure projects needed an elite, technology-integrated protection partner capable of detecting and neutralizing security vulnerabilities before they become active threats.
                </p>
                <p className="text-metallic-silver/80 text-sm sm:text-base leading-relaxed">
                  Our foundation is built upon military-grade discipline, continuous technological adaptation, and rigorous vetting processes. By combining physical security officers with 24/7 AI-assisted CCTV remote monitoring and rapid response coordination, we deliver a multilayered security shield for commercial, residential, and event-focused clients.
                </p>
              </div>

              {/* Side Visual */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-xl border border-white/10 overflow-hidden shadow-card-shadow">
                  <Image
                    src="/images/security_guards.png"
                    alt="Iris 337 Operational Force"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="bg-tactical-navy border-y border-white/5 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-tactical-midnight border border-white/5 p-8 rounded-xl space-y-4">
                <div className="w-12 h-12 bg-electric-blue/10 rounded-lg flex items-center justify-center border border-electric-blue/20">
                  <Target className="w-6 h-6 text-electric-blue" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl uppercase tracking-wide text-white">
                  Our Mission
                </h3>
                <p className="text-metallic-silver/70 text-sm leading-relaxed">
                  To provide reliable, proactive, and technology-driven security services that protect lives, properties, businesses, and communities. We are committed to exceeding client expectations through highly trained personnel, rapid response, discipline, and exceptional customer service while building a safer Africa for all.
                </p>
              </div>

              <div className="bg-tactical-midnight border border-white/5 p-8 rounded-xl space-y-4">
                <div className="w-12 h-12 bg-security-gold/10 rounded-lg flex items-center justify-center border border-security-gold/20">
                  <Compass className="w-6 h-6 text-security-gold" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl uppercase tracking-wide text-white">
                  Our Vision
                </h3>
                <p className="text-metallic-silver/70 text-sm leading-relaxed">
                  To become Africa’s most trusted and respected security services company, delivering world-class protection solutions through professionalism, innovation, integrity, and excellence. We envision a continent where businesses and communities thrive without fear, secured by our elite vigilance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Message */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-tactical-navy/50 border border-white/5 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8 space-y-6">
                  <h3 className="text-xs uppercase tracking-widest text-security-gold font-bold">
                    Executive Message
                  </h3>
                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white uppercase">
                    Vigilance Is Our Guarantee
                  </h2>
                  <blockquote className="text-metallic-silver/90 italic text-base leading-relaxed">
                    "At Iris 337, we recognize that our clients are placing their most valuable assets—their people and their livelihoods—in our hands. This is a trust we hold with absolute solemnity. Our operations team coordinates around the clock to maintain complete readiness. When you partner with us, you are not just hiring security guards; you are deploying an elite security command structure dedicated to your protection."
                  </blockquote>
                  <div className="pt-2">
                    <div className="font-heading font-bold text-white uppercase text-base">
                      Operational Director
                    </div>
                    <div className="text-xs text-electric-blue font-semibold uppercase tracking-wider">
                      IRIS 337 Security Command
                    </div>
                  </div>
                </div>

                {/* Right seal badge graphic */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-40 h-40 rounded-full border-4 border-dashed border-white/10 flex items-center justify-center relative">
                    <Shield className="w-16 h-16 text-security-gold/25" />
                    <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
                      <svg viewBox="0 0 100 100" className="w-full h-full fill-metallic-silver/30 font-heading text-[8px] uppercase tracking-wider">
                        <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                        <text>
                          <textPath href="#circlePath">
                            • IRIS 337 SECURITY SERVICES • TRUSTED VIGILANCE •
                          </textPath>
                        </text>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
