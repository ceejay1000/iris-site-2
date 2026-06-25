import Link from "next/link";
import { Shield, Eye, Camera, Activity, Clock, Users, Award, CheckCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Our Services | Iris 337 Security Services",
  description:
    "Explore our professional security solutions: physical guards, CCTV installation, remote video surveillance monitoring, mobile patrol, and close protection services.",
};

const SERVICES_LIST = [
  {
    id: "guard",
    icon: Shield,
    title: "Security Guard Services",
    tagline: "Highly Disciplined Static and Mobile Personnel",
    description:
      "We provide rigorously trained and vetted security guards to secure corporate buildings, residential premises, banks, and construction sites. Our guards are disciplined in access control, threat identification, and emergency management.",
    features: [
      "Rigorous background checks & security clearance verification",
      "Tailored emergency protocols and site instructions",
      "Smart, professional corporate uniform appearance",
      "24/7 supervisor check-ins and patrol synchronization",
    ],
  },
  {
    id: "cctv-surveillance",
    icon: Eye,
    title: "CCTV Surveillance Monitoring",
    tagline: "24/7 Active Remote Operations Center",
    description:
      "Our state-of-the-art Remote Operations Center actively monitors your security feeds in real-time. Using advanced AI threat detection, we identify suspicious movements and immediately coordinate tactical response teams.",
    features: [
      "Real-time video analytics and pattern warning triggers",
      "Immediate incident logging and digital archiving",
      "Direct backup communication with emergency dispatchers",
      "Remote system configuration and network status sweeps",
    ],
  },
  {
    id: "cctv-installation",
    icon: Camera,
    title: "CCTV Camera Installation",
    tagline: "High-Definition Hardware & Network Architecture",
    description:
      "We design and deploy robust camera networks using the latest ultra-HD, thermal, and night-vision hardware. Our engineers ensure complete blindspot elimination and secure remote access for your local management.",
    features: [
      "Site structural audits for optimized camera positioning",
      "IP-based network architecture with secure firewalls",
      "Smart integration with local storage and cloud backups",
      "Comprehensive customer training and preventive maintenance",
    ],
  },
  {
    id: "patrol",
    icon: Activity,
    title: "Mobile Patrol Services",
    tagline: "Visible, Proactive Deterrant Sweeps",
    description:
      "We deploy marked operational vehicles to perform scheduled or randomized patrol checks on your facilities. This active patrolling deters trespassers, checks access points, and provides rapid support.",
    features: [
      "GPS tracking and electronic checkpoint scanning logs",
      "Randomized patrol routes to prevent schedule tracking",
      "Thorough checks of gates, locks, and perimeter fencing",
      "Immediate backup dispatch for stationary guards",
    ],
  },
  {
    id: "alarm",
    icon: Clock,
    title: "Emergency Alarm Response",
    tagline: "Critical Response Timing When It Matters Most",
    description:
      "In the event of an alarm trigger, panic button activation, or sensor breach, our closest armed or tactical response team is dispatched immediately to secure your location and coordinate with authorities.",
    features: [
      "Guaranteed prompt response dispatch times",
      "Fully equipped emergency vehicles with tactical capabilities",
      "Direct liaison with state police and medical responders",
      "Comprehensive incident reporting and post-event audits",
    ],
  },
  {
    id: "escort",
    icon: Users,
    title: "Escort & Close Protection",
    tagline: "Elite Bodyguard Details and Dignitary Logistics",
    description:
      "Our close protection teams secure VIPs, corporate executives, diplomats, and high-net-worth individuals. We plan transit routes, screen venues, and maintain quiet, defensive vigilance to manage safety variables.",
    features: [
      "Highly trained close protection operatives (bodyguards)",
      "Secure vehicle convoy logistics and itinerary audits",
      "Threat assessment briefs and dynamic hazard planning",
      "Discreet integration with client operations or public schedules",
    ],
  },
  {
    id: "event",
    icon: Award,
    title: "Event Security Management",
    tagline: "Crowd Dynamics Control and Venue Safety Layouts",
    description:
      "We coordinate event security grids from initial venue planning through guest check-ins. Our teams control access parameters, direct guest flows, and stand ready to contain any disturbances.",
    features: [
      "Venue capacity, exits, and fire-escape coordination",
      "Access screening, bag checking, and guest-list checks",
      "Tactical team placement and perimeter line integrity",
      "Discreet and effective crowd behavior management",
    ],
  },
];

export default function Services() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Header Hero */}
        <section className="bg-tactical-navy py-20 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-electric-blue/5 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-black tracking-tight text-white uppercase">
              Our Security Solutions
            </h1>
            <p className="text-base sm:text-lg text-metallic-silver/80 max-w-2xl mx-auto">
              Tactical protection services built to address specialized requirements. Navigate our service lines below.
            </p>
          </div>
        </section>

        {/* Services Detail List */}
        <section className="py-20 space-y-24">
          {SERVICES_LIST.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`scroll-mt-28 py-12 ${
                  isEven ? "bg-transparent" : "bg-tactical-navy/20 border-y border-white/5"
                }`}
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Content Block */}
                    <div className={`lg:col-span-7 space-y-6 ${isEven ? "" : "lg:order-2"}`}>
                      <div className="w-12 h-12 bg-electric-blue/10 rounded-lg flex items-center justify-center border border-electric-blue/20">
                        <service.icon className="w-6 h-6 text-electric-blue" />
                      </div>
                      <div className="space-y-1">
                        <h2 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase">
                          {service.title}
                        </h2>
                        <p className="text-xs uppercase tracking-widest text-security-gold font-bold">
                          {service.tagline}
                        </p>
                      </div>
                      <p className="text-metallic-silver/85 text-sm sm:text-base leading-relaxed">
                        {service.description}
                      </p>
                      
                      {/* Features Bullet List */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {service.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start space-x-3">
                            <CheckCircle className="w-4 h-4 text-electric-blue shrink-0 mt-0.5" />
                            <span className="text-xs text-metallic-silver/80 leading-snug">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visual Card / Action Column */}
                    <div className={`lg:col-span-5 flex justify-center ${isEven ? "" : "lg:order-1"}`}>
                      <div className="bg-tactical-navy border border-white/5 rounded-xl p-8 w-full max-w-[380px] shadow-card-shadow text-center space-y-6">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                          <Shield className="w-8 h-8 text-security-gold/40" />
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-heading font-bold text-white text-base uppercase">
                            Need this Protection?
                          </h4>
                          <p className="text-xs text-metallic-silver/60">
                            Book a consulting assessment to configure this service for your assets.
                          </p>
                        </div>
                        <Link
                          href={`/contact?service=${service.id}`}
                          className="inline-flex items-center justify-center w-full bg-security-blue hover:bg-electric-blue text-white font-bold py-3 rounded-md transition-all text-xs uppercase tracking-wider"
                        >
                          Request Setup Proposal
                          <ArrowRight className="w-4 h-4 ml-1.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </>
  );
}
