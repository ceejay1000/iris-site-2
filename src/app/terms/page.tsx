import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Terms of Use | Iris 337 Security Services",
  description: "Terms of service and operational frameworks for clients of Iris 337 Security Services.",
};

export default function Terms() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="bg-tactical-navy py-16 border-b border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase">
              Terms of Use
            </h1>
            <p className="text-xs text-metallic-silver/50 uppercase tracking-widest">
              Last Updated: June 25, 2026
            </p>
          </div>
        </section>

        <section className="py-16 text-metallic-silver/85">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed">
            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing this website, requesting quotes, or engaging the services of IRIS 337 Security Services Ltd, you agree to comply with and be bound by these Terms of Use and the associated Service Agreements.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                2. Scope of Service
              </h2>
              <p>
                This website provides company details, service lists, and assessment request capabilities. All physical guard assignments, CCTV monitoring SLAs, and patrol vehicle schedules are subject to separate, legally binding Service Contracts signed directly by authorized officers of IRIS 337.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                3. Accuracy of Site Information
              </h2>
              <p>
                While we make every effort to ensure information, pricing structures, and specifications are accurate, operational requirements may dictate dynamic changes. We reserve the right to modify services, response guidelines, or equipment options without notice.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                4. Client Responsibilities
              </h2>
              <p>
                Clients requesting remote surveillance or alarm response must supply accurate site coordinates, structural details, and contact numbers. Failure to provide correct details may affect deployment speeds or dispatch effectiveness.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                5. Intellectual Property
              </h2>
              <p>
                All brand marks, logos, shield designs, custom icons, text copywriting, and generated graphics on this portal are the exclusive intellectual property of IRIS 337 Security Services Ltd and may not be reproduced without written consent.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
