import Image from "next/image";
import { Shield, Eye, Camera, Activity } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Gallery | Iris 337 Security Services",
  description:
    "View our operational force, control room setups, patrol fleet, and equipment in our security operations gallery.",
};

const GALLERY_IMAGES = [
  {
    src: "/images/security_guards.png",
    title: "Security Officers",
    category: "Physical Force",
    description: "Disciplined and professionally trained personnel stationed on site.",
  },
  {
    src: "/images/control_room.png",
    title: "Operations Center",
    category: "Monitoring Hub",
    description: "State-of-the-art remote monitoring center keeping watch 24/7/365.",
  },
  {
    src: "/images/patrol_vehicle.png",
    title: "Patrol Fleet",
    category: "Mobile Patrol",
    description: "Marked operational vehicles equipped for rapid tactical dispatch.",
  },
];

export default function Gallery() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Header Hero */}
        <section className="bg-tactical-navy py-20 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-electric-blue/5 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-black tracking-tight text-white uppercase">
              Operational Gallery
            </h1>
            <p className="text-base sm:text-lg text-metallic-silver/80 max-w-2xl mx-auto">
              A visual display of our operational readiness, advanced monitoring centers, and security fleet in action.
            </p>
          </div>
        </section>

        {/* Gallery Image Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {GALLERY_IMAGES.map((img, idx) => (
                <div
                  key={idx}
                  className="bg-tactical-navy border border-white/5 rounded-xl overflow-hidden shadow-card-shadow flex flex-col group hover:border-electric-blue/20 transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-tactical-midnight/80 backdrop-blur border border-white/10 px-2.5 py-1 rounded text-[10px] font-bold text-electric-blue uppercase tracking-wider">
                      {img.category}
                    </div>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-heading font-bold text-white text-lg uppercase tracking-wide">
                      {img.title}
                    </h3>
                    <p className="text-metallic-silver/70 text-xs leading-relaxed">
                      {img.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
