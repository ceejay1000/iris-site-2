import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy | Iris 337 Security Services",
  description: "Privacy Policy and information security protection standards at Iris 337 Security Services.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="bg-tactical-navy py-16 border-b border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase">
              Privacy Policy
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
                1. Overview
              </h2>
              <p>
                At IRIS 337 Security Services Ltd, we hold information protection and personal data privacy with the same degree of vigilance as our physical security operations. This policy explains how we collect, store, process, and protect your information when you interact with our website, request quotes, or submit assessment applications.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                2. Information Collection
              </h2>
              <p>
                We collect personal information directly when you use our contact and assessment forms. This information may include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Your name, email address, phone number, and company name.</li>
                <li>Details about your facilities, locations, and specific security concerns.</li>
                <li>Digital coordinates or map inputs you supply to help us run vulnerability assessments.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                3. Use of Information
              </h2>
              <p>
                Any information collected is used exclusively to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Formulate customized physical security plans and CCTV quotes.</li>
                <li>Dispatch response units or coordinators to your properties as requested.</li>
                <li>Improve our corporate operations and ensure quality service delivery.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                4. Data Protection Standards
              </h2>
              <p>
                We do not sell, trade, or share your personal data with third-party organizations. All electronic records are stored on secure servers with restricted access controls. Only authorized command center managers are granted access to your site profiles.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading font-bold text-white text-xl uppercase tracking-wide">
                5. Contact
              </h2>
              <p>
                If you have questions regarding our data storage practices or wish to request data erasure, email our administrative team at{" "}
                <a href="mailto:info@iris337security.com" className="text-electric-blue hover:underline">
                  info@iris337security.com
                </a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
