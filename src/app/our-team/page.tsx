import Image from "next/image";
import Link from "next/link";
import { Shield, CheckCircle, Heart, Star, Award, Award as Badge } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Our Team | Iris 337 Security Services",
  description:
    "Meet the experienced tactical command structure and disciplined field officers securing clients at Iris 337 Security Services.",
};

const LEADERSHIP_MEMBERS = [
  {
    name: "Commanding Officer / Director",
    role: "Director of Security Operations",
    bio: "Over 15 years of corporate security leadership and tactical command experience. Oversees the central command, emergency response vehicles, and elite Close Protection teams.",
  },
  {
    name: "Head of CCTV Surveillance",
    role: "Central Monitoring Administrator",
    bio: "Expert in video network architecture, IP infrastructure, and AI surveillance systems. Manages our remote operations control room and alarm monitoring dispatch.",
  },
];

export default function Team() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Header Hero */}
        <section className="bg-tactical-navy py-20 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-electric-blue/5 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-black tracking-tight text-white uppercase">
              Our Security Team
            </h1>
            <p className="text-base sm:text-lg text-metallic-silver/80 max-w-2xl mx-auto">
              Meet the command directors and patrol officers maintaining maximum vigilance across all service lines.
            </p>
          </div>
        </section>

        {/* Leadership Members Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3 py-1">
                <Shield className="w-3.5 h-3.5 text-electric-blue" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-electric-blue">
                  Command Directors
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-heading font-extrabold uppercase text-white">
                Executive Leadership
              </h2>
              <p className="text-sm text-metallic-silver/70">
                Guiding our field officers with strategic oversight, absolute discipline, and structured operational workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {LEADERSHIP_MEMBERS.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-tactical-navy border border-white/5 rounded-xl p-8 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-white/5 rounded-full border border-white/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-security-gold" />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="font-heading font-bold text-white text-lg uppercase tracking-wide">
                        {member.name}
                      </h3>
                      <p className="text-xs text-electric-blue uppercase tracking-wider font-semibold">
                        {member.role}
                      </p>
                    </div>
                    <p className="text-metallic-silver/75 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] text-metallic-silver/50 tracking-wider uppercase font-semibold">
                    <Badge className="w-3.5 h-3.5 text-security-gold" />
                    Security Verified Operative
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Personnel Highlight */}
        <section className="bg-tactical-navy border-t border-white/5 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                  <Star className="w-3.5 h-3.5 text-security-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                    Field Standards
                  </span>
                </div>
                <h2 className="text-3xl font-heading font-extrabold uppercase text-white">
                  Our Security Officers
                </h2>
                <p className="text-metallic-silver/85 text-sm sm:text-base leading-relaxed">
                  Our stationary guards and mobile response personnel represent the backbone of IRIS 337. We implement rigid training cycles, ensuring that every guard is capable of managing security parameters, handling access hardware, and reacting appropriately during emergency situations.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    "Criminal background and reference clearances",
                    "Rigorous physical conditioning & discipline drills",
                    "First-aid, emergency response, and fire safety training",
                    "Fully synchronized communication with central control",
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-electric-blue shrink-0 mt-0.5" />
                      <span className="text-xs text-metallic-silver/70 leading-snug">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Side Visual Representation */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-xl border border-white/10 overflow-hidden shadow-card-shadow">
                  <Image
                    src="/images/security_guards.png"
                    alt="Iris 337 Security Guards"
                    fill
                    className="object-cover"
                  />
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
