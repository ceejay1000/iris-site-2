import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Eye,
  CheckCircle,
  Phone,
  MessageSquare,
  Lock,
  Camera,
  Activity,
  Award,
  Users,
  Compass,
  ArrowRight,
  TrendingUp,
  Cpu,
  Zap,
  Building,
  UserCheck,
  BookOpen,
  Briefcase,
  Heart,
  Clock,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationForm from "@/components/forms/ConsultationForm";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* SECTION 1: HERO SECTION */}
        <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
          {/* Subtle Background Glows */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-electric-blue/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-security-gold/5 blur-[120px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Side Info */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3.5 py-1.5">
                  <Shield className="w-4 h-4 text-electric-blue" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-electric-blue">
                    Elite Security & Surveillance
                  </span>
                </div>
                
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-white leading-[1.1] uppercase">
                  Guarding Africa <br />
                  <span className="text-gradient-blue">With Excellence</span>
                </h1>
                
                <p className="text-base sm:text-lg text-metallic-silver/85 max-w-xl font-normal leading-relaxed">
                  IRIS 337 Security Services Ltd provides premium, proactive, and technology-driven protection solutions for corporations, high-profile assets, and private clients across Ghana and the African continent.
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-security-blue hover:bg-electric-blue text-white font-bold px-6 py-4 rounded-md shadow-blue-glow transition-all text-base tracking-wide border border-transparent text-center"
                  >
                    Request Security Consultation
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                  <a
                    href="tel:0595325864"
                    className="inline-flex items-center justify-center bg-security-gold hover:bg-premium-gold text-tactical-midnight font-bold px-6 py-4 rounded-md transition-all text-base tracking-wide text-center"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Operations Now
                  </a>
                </div>
                
                {/* Trust Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/5">
                  {[
                    "Licensed & Accredited",
                    "24/7 Monitoring",
                    "Rapid Tactical Response",
                    "Elite Trained Officers",
                  ].map((badge, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-electric-blue shrink-0" />
                      <span className="text-xs font-semibold text-metallic-silver/90 leading-tight">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Right Side Visuals */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-[450px] aspect-square rounded-xl border border-white/10 overflow-hidden shadow-card-shadow">
                  {/* Subtle decorative grid/lights */}
                  <div className="absolute inset-0 bg-gradient-to-t from-tactical-midnight via-transparent to-transparent z-10" />
                  <div className="absolute top-4 right-4 bg-tactical-midnight/80 border border-white/15 px-3 py-1.5 rounded-md flex items-center gap-1.5 z-20 text-xs font-bold text-electric-blue shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    SECURE LIVE
                  </div>
                  
                  <Image
                    src="/images/security_guards.png"
                    alt="Iris 337 Security Personnel"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: TRUST BAR (METRICS) */}
        <section className="bg-tactical-black border-y border-white/5 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { metric: "10+", label: "Years Experience" },
                { metric: "500+", label: "Assets Protected" },
                { metric: "24/7/365", label: "Surveillance Ops" },
                { metric: "100%", label: "Vetted & Certified Personnel" },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl sm:text-5xl font-heading font-black text-electric-blue tracking-tight">
                    {item.metric}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-metallic-silver/60">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: ABOUT COMPANY */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              {/* Left Image Section */}
              <div className="lg:col-span-5 order-2 lg:order-1 relative flex justify-center">
                <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-xl border border-white/10 overflow-hidden shadow-card-shadow">
                  <div className="absolute inset-0 bg-gradient-to-t from-tactical-midnight via-transparent to-transparent z-10" />
                  <Image
                    src="/images/patrol_vehicle.png"
                    alt="Iris 337 Security Operations"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              
              {/* Right Content Section */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                  <Shield className="w-3.5 h-3.5 text-security-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                    Corporate Credentials
                  </span>
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white leading-tight">
                  Who We Are
                </h2>
                
                <p className="text-metallic-silver/80 text-base leading-relaxed">
                  IRIS 337 Security Services Ltd is committed to becoming Africa&apos;s most trusted security partner by providing dependable, professional, and innovative security solutions that inspire confidence and peace of mind. We approach safety not merely as a presence, but as a proactive, intelligence-driven operation.
                </p>
                
                <div className="space-y-4 pt-2">
                  <div className="p-5 rounded-lg bg-white/5 border border-white/5">
                    <h3 className="font-heading font-bold text-lg text-white mb-2 uppercase tracking-wide flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-electric-blue rounded-full" />
                      Our Vision
                    </h3>
                    <p className="text-metallic-silver/70 text-sm leading-relaxed">
                      To become Africa&apos;s most trusted and respected security services company, delivering world-class protection solutions through professionalism, innovation, integrity, and excellence.
                    </p>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-white/5 border border-white/5">
                    <h3 className="font-heading font-bold text-lg text-white mb-2 uppercase tracking-wide flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-security-gold rounded-full" />
                      Our Mission
                    </h3>
                    <p className="text-metallic-silver/70 text-sm leading-relaxed">
                      To provide reliable, proactive, and technology-driven security services that protect lives, properties, businesses, and communities. We exceed client expectations through highly trained personnel, rapid response, and exceptional customer service.
                    </p>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-electric-blue hover:text-white transition-colors"
                  >
                    Learn More About Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: SERVICES OVERVIEW */}
        <section id="services" className="py-24 bg-tactical-navy border-y border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3 py-1">
                <Lock className="w-3.5 h-3.5 text-electric-blue" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-electric-blue">
                  Security Portfolio
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white">
                Our Security Services
              </h2>
              <p className="text-sm sm:text-base text-metallic-silver/70">
                Comprehensive, elite protection solutions tailored to satisfy the demanding requirements of commercial, institutional, and residential clients.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  id: "guard",
                  icon: Shield,
                  title: "Security Guard Services",
                  desc: "Highly trained, vetted, and disciplined physical officers for asset protection, access control, and corporate safety.",
                },
                {
                  id: "cctv-surveillance",
                  icon: Eye,
                  title: "CCTV Surveillance Monitoring",
                  desc: "24/7 video monitoring from our dedicated command center, providing proactive surveillance and threat containment.",
                },
                {
                  id: "cctv-installation",
                  icon: Camera,
                  title: "CCTV Camera Installation",
                  desc: "Strategic hardware deployment and system architecture setup with ultra-HD cameras and advanced network recording.",
                },
                {
                  id: "patrol",
                  icon: Activity,
                  title: "Mobile Patrol Services",
                  desc: "Regular premises patrols and security sweeps with marked operations vehicles to deter threat vectors.",
                },
                {
                  id: "alarm",
                  icon: Clock,
                  title: "Emergency Alarm Response",
                  desc: "Immediate tactical mobilization upon security alert triggers, securing sites within critical minutes.",
                },
                {
                  id: "escort",
                  icon: Users,
                  title: "Escort & Close Protection",
                  desc: "Elite bodyguard details, secure transit logistics, and executive protection services for dignitaries and VIPs.",
                },
                {
                  id: "event",
                  icon: Award,
                  title: "Event Security Management",
                  desc: "Comprehensive safety audits, guest screening, crowd dynamics control, and tactical positioning for major events.",
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="bg-tactical-midnight/50 border border-white/5 hover:border-electric-blue/30 rounded-xl p-8 space-y-6 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-subtle-glow flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-electric-blue/10 rounded-lg flex items-center justify-center border border-electric-blue/20">
                      <service.icon className="w-6 h-6 text-electric-blue" />
                    </div>
                    <h3 className="font-heading font-extrabold text-xl text-white tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-metallic-silver/70 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-metallic-silver hover:text-electric-blue transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHY CHOOSE US */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                  <CheckCircle className="w-3.5 h-3.5 text-security-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                    Unrivalled Protection
                  </span>
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white leading-tight">
                  Why Clients Trust IRIS 337
                </h2>
                
                <p className="text-metallic-silver/80 text-base">
                  We maintain strict operational guidelines and hire only elite officers. Our strategic infrastructure provides the highest levels of safety and security capability.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  {[
                    {
                      icon: UserCheck,
                      title: "Highly Trained Personnel",
                      desc: "Intensive training, discipline drills, and background checks on all operatives.",
                    },
                    {
                      icon: Cpu,
                      title: "Technology Driven",
                      desc: "Utilizing AI analytics, HD monitoring, and thermal tracking solutions.",
                    },
                    {
                      icon: Zap,
                      title: "Rapid Tactical Response",
                      desc: "Strategically located standby response teams for immediate action.",
                    },
                    {
                      icon: Shield,
                      title: "24/7 Total Vigilance",
                      desc: "Uninterrupted coverage, active dispatching, and continuous threat monitoring.",
                    },
                  ].map((feat, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-security-gold/10 rounded-md flex items-center justify-center border border-security-gold/20 shrink-0">
                          <feat.icon className="w-4 h-4 text-security-gold" />
                        </div>
                        <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wide">
                          {feat.title}
                        </h4>
                      </div>
                      <p className="text-metallic-silver/60 text-xs leading-relaxed pl-10">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Right Column Visual */}
              <div className="lg:col-span-6 relative flex justify-center">
                <div className="relative w-full max-w-[480px] aspect-video sm:aspect-square rounded-xl border border-white/10 overflow-hidden shadow-card-shadow">
                  <div className="absolute inset-0 bg-gradient-to-t from-tactical-midnight via-transparent to-transparent z-10" />
                  <Image
                    src="/images/control_room.png"
                    alt="Iris 337 Command Center"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: CORE VALUES */}
        <section className="py-24 bg-tactical-black border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3 py-1">
                <Award className="w-3.5 h-3.5 text-electric-blue" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-electric-blue">
                  Company Principles
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white">
                Our Core Values
              </h2>
              <p className="text-sm sm:text-base text-metallic-silver/70">
                The foundational values driving our operations, client engagements, and daily commitments.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Integrity",
                  desc: "We operate with absolute honesty, transparency, and high ethical standards in every relationship.",
                },
                {
                  title: "Professionalism",
                  desc: "We maintain peak discipline, smart uniform appearance, and pristine conduct at all times.",
                },
                {
                  title: "Vigilance",
                  desc: "We stay alert, proactive, and tactical to prevent and neutralize threats before they materialize.",
                },
                {
                  title: "Excellence",
                  desc: "We continuously strive to exceed operational targets and client safety expectations.",
                },
                {
                  title: "Accountability",
                  desc: "We take full responsibility for our protection strategies, decisions, and outcomes.",
                },
                {
                  title: "Reliability",
                  desc: "Our clients rely on us for consistent, timely, and unwavering security solutions.",
                },
                {
                  title: "Innovation",
                  desc: "We adopt advanced technology, tactical tools, and predictive strategies to stay ahead.",
                },
                {
                  title: "Respect",
                  desc: "We value our clients, staff, and local communities, treating everyone with deep dignity.",
                },
              ].map((val, idx) => (
                <div
                  key={idx}
                  className="bg-tactical-navy border border-white/5 hover:border-electric-blue/20 p-6 rounded-lg space-y-3 transition-all duration-300 hover:shadow-subtle-glow group"
                >
                  <h3 className="font-heading font-bold text-white text-lg uppercase tracking-wide flex items-center justify-between">
                    {val.title}
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-blue group-hover:scale-150 transition-transform" />
                  </h3>
                  <p className="text-metallic-silver/70 text-xs leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: INDUSTRIES WE SERVE */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                <Building className="w-3.5 h-3.5 text-security-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                  Operational Scope
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white">
                Industries We Protect
              </h2>
              <p className="text-sm sm:text-base text-metallic-silver/70">
                Customized protection frameworks built to address specific security challenges across critical sectors.
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Financial & Banking", icon: Shield, desc: "Cash-in-transit, access control, and vaults." },
                { title: "Healthcare Facilities", icon: Heart, desc: "Patient safety, perimeter guarding, and emergency planning." },
                { title: "Educational Institutions", icon: BookOpen, desc: "Campus security, crowd containment, and student safety." },
                { title: "Construction Sites", icon: Building, desc: "Asset deterrence, camera tower setups, and night patrols." },
                { title: "Retail & Malls", icon: Briefcase, desc: "Loss prevention, surveillance networks, and store protection." },
                { title: "Hospitality & Hotels", icon: Users, desc: "Vetting services, access management, and VIP escorting." },
                { title: "Warehousing & Logistics", icon: Lock, desc: "Supply chain surveillance, access points, and cargo safety." },
                { title: "Religious Institutions", icon: Compass, desc: "Congregation protection and event security plans." },
              ].map((ind, idx) => (
                <div
                  key={idx}
                  className="bg-tactical-navy/40 border border-white/5 hover:border-electric-blue/15 p-6 rounded-lg space-y-4 text-left transition-all duration-300 hover:bg-tactical-navy/60"
                >
                  <div className="w-10 h-10 bg-electric-blue/5 rounded-md flex items-center justify-center border border-electric-blue/10">
                    <ind.icon className="w-5 h-5 text-electric-blue" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wide leading-tight">
                      {ind.title}
                    </h3>
                    <p className="text-metallic-silver/60 text-xs leading-normal">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: MISSION STATEMENT */}
        <section className="py-20 bg-tactical-navy border-y border-white/5 relative overflow-hidden">
          {/* Decorative shield outline watermark */}
          <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.02] text-white pointer-events-none">
            <Shield className="w-[500px] h-[500px]" />
          </div>
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-security-gold font-bold">
              Our Solemn Mandate
            </h3>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold uppercase text-white leading-relaxed max-w-4xl mx-auto">
              &ldquo;We provide reliable, proactive, and technology-driven security services that protect lives, properties, businesses, and communities across Africa.&rdquo;
            </h2>
            <div className="w-12 h-1 bg-security-gold mx-auto rounded-full" />
          </div>
        </section>

        {/* SECTION 9: OUR PEOPLE */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3 py-1">
                <Users className="w-3.5 h-3.5 text-electric-blue" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-electric-blue">
                  The Vanguard
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white">
                The People Behind The Protection
              </h2>
              <p className="text-sm sm:text-base text-metallic-silver/70">
                Meet the highly vetted command structures and tactical operatives keeping our clients safe every single day.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Personnel description card */}
              <div className="bg-tactical-navy border border-white/5 p-8 rounded-xl space-y-6 shadow-card-shadow">
                <h3 className="font-heading font-black text-2xl uppercase tracking-wider text-white">
                  Operational Discipline
                </h3>
                <p className="text-sm text-metallic-silver/85 leading-relaxed">
                  We believe that security is only as good as the personnel deployed. That is why all IRIS 337 guards undergo a rigorous vetting process, mandatory physical fitness checks, security clearance verification, and continuous tactical training.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Complete criminal background clearances",
                    "Rigorous physical and psychological vetting",
                    "Continuous updates on surveillance & technology",
                    "Dedicated response protocols & command sync",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-metallic-silver">
                      <CheckCircle className="w-4 h-4 text-electric-blue shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href="/our-team"
                    className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-electric-blue hover:text-white transition-colors"
                  >
                    Meet Our Leadership Team
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
              
              {/* Visual Grid representing security team */}
              <div className="relative aspect-[4/3] rounded-xl border border-white/10 overflow-hidden shadow-card-shadow">
                <Image
                  src="/images/security_guards.png"
                  alt="Iris 337 Security Team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tactical-midnight/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-tactical-black/80 backdrop-blur border border-white/5 p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wide">
                      IRIS 337 Operational Force
                    </h4>
                    <p className="text-[10px] text-metallic-silver/60 uppercase tracking-widest">
                      Ready. Disciplined. Vigilant.
                    </p>
                  </div>
                  <Shield className="w-6 h-6 text-security-gold" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: PROCESS TIMELINE */}
        <section className="py-24 bg-tactical-navy border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                <TrendingUp className="w-3.5 h-3.5 text-security-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                  Our Method
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white">
                How We Secure What Matters Most
              </h2>
              <p className="text-sm sm:text-base text-metallic-silver/70">
                A systematic, analytical deployment timeline designed to identify vulnerabilities and lock down assets.
              </p>
            </div>
            
            {/* Timeline Row */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
              {/* Connector Line for Desktop */}
              <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-0.5 bg-white/5 z-0" />
              
              {[
                { step: "01", title: "Consultation", desc: "Understanding the operational structure and security needs." },
                { step: "02", title: "Risk Assessment", desc: "Performing physical vulnerability audits on target sites." },
                { step: "03", title: "Security Planning", desc: "Designing custom positioning, surveillance, and routes." },
                { step: "04", title: "Deployment", desc: "Mobilizing vetted personnel and setting up HD equipment." },
                { step: "05", title: "Monitoring", desc: "Continuous 24/7 command center sync and regular audits." },
              ].map((item, idx) => (
                <div key={idx} className="relative z-10 text-center space-y-4">
                  <div className="mx-auto w-14 h-14 bg-tactical-midnight border-2 border-electric-blue rounded-full flex items-center justify-center font-heading font-black text-white text-lg shadow-blue-glow">
                    {item.step}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-white text-base uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-metallic-silver/60 text-xs leading-relaxed max-w-[200px] mx-auto">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 11: TESTIMONIALS */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <div className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-md px-3 py-1">
                <MessageSquare className="w-3.5 h-3.5 text-electric-blue" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-electric-blue">
                  Client Endorsements
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white">
                What Clients Say
              </h2>
              <p className="text-sm sm:text-base text-metallic-silver/70">
                Hear from industrial leaders, property developers, and companies secured by IRIS 337.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "IRIS 337 locked down our construction site within hours of a safety alert. Their camera towers and mobile night patrols are incredibly reliable.",
                  name: "Kwame Mensah",
                  role: "Project Manager, Gold Coast Logistics",
                },
                {
                  quote: "The CCTV remote monitoring integration has saved us thousands. Knowing their tactical dispatch team watches our warehouses 24/7 gives complete peace of mind.",
                  name: "Abena Boateng",
                  role: "Head of Operations, Apex Retail Group",
                },
                {
                  quote: "Professional event security at its finest. They handled our corporate AGM with absolute discipline, access screening, and VIP close protection.",
                  name: "David Vance",
                  role: "Executive Director, Summit Finance Ltd",
                },
              ].map((test, idx) => (
                <div
                  key={idx}
                  className="bg-tactical-navy border border-white/5 rounded-xl p-8 space-y-6 flex flex-col justify-between"
                >
                  <p className="text-metallic-silver/80 text-sm italic leading-relaxed">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                  <div className="space-y-1 pt-4 border-t border-white/5">
                    <div className="font-heading font-bold text-white text-sm uppercase tracking-wide">
                      {test.name}
                    </div>
                    <div className="text-[11px] text-electric-blue font-semibold uppercase tracking-wider">
                      {test.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 12: FINAL CTA */}
        <section id="contact-form" className="py-24 bg-tactical-black border-t border-white/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              {/* Left text column */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div className="inline-flex items-center space-x-2 bg-security-gold/10 border border-security-gold/20 rounded-md px-3 py-1">
                  <Shield className="w-3.5 h-3.5 text-security-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-security-gold">
                    Instant Security Assessment
                  </span>
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-heading font-extrabold uppercase text-white leading-tight">
                  Ready to Protect What Matters Most?
                </h2>
                
                <p className="text-metallic-silver/80 text-base leading-relaxed">
                  Speak with our command center managers today. Book a comprehensive physical risk and vulnerability assessment for your properties or facilities.
                </p>
                
                <div className="space-y-4 pt-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-security-gold" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-metallic-silver/50">Emergency Contact Line</div>
                      <a href="tel:0595325864" className="font-heading font-black text-lg text-white hover:text-security-gold transition-colors">
                        0595325864
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-electric-blue" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-metallic-silver/50">WhatsApp Active Support</div>
                      <a
                        href="https://wa.me/233595325864"
                        target="_blank"
                        rel="noreferrer"
                        className="font-heading font-black text-lg text-white hover:text-electric-blue transition-colors"
                      >
                        +233 59 532 5864
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Form column */}
              <div className="lg:col-span-6">
                <ConsultationForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
