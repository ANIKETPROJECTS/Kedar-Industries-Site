import { Layout } from "@/components/layout";
import { CheckCircle2, ShieldCheck, FileText, Settings, Microscope } from "lucide-react";
import { motion } from "framer-motion";

const certifications = [
  { name: "ISO 9001:2015", desc: "Quality Management System", certNo: "23UQAJ9403, QAMS Certification", color: "border-primary text-primary" },
  { name: "ISO 45001:2018", desc: "Occupational Health & Safety", certNo: "23UOAJ9603", color: "border-[hsl(133,65%,29%)] text-[hsl(133,65%,29%)]" },
  { name: "ISO 14001:2015", desc: "Environmental Management", certNo: "23UEAJ9503", color: "border-[hsl(133,65%,29%)] text-[hsl(133,65%,29%)]" },
  { name: "IATF 16949:2016", desc: "Automotive Quality Management", certNo: "23UABF1903", color: "border-[hsl(2,77%,45%)] text-[hsl(2,77%,45%)]" },
  { name: "ZED Silver Certificate", desc: "MSME Sustainable Certification", certNo: "27102025_619613", color: "border-primary text-primary" }
];

const registrations = [
  { label: "GST No", value: "27CLYPP3257R1ZR" },
  { label: "MSME (Udyog Aadhar)", value: "MH23A0036687" },
  { label: "Udyam Certificate", value: "UDYAM-MH-23-0025607" },
  { label: "PAN", value: "CLYPP3257R" },
  { label: "Factory Act License", value: "1920600313117041" },
  { label: "PF No", value: "KDNSK3920716000" },
  { label: "ESI No", value: "36000276010000999" },
  { label: "Importer-Exporter Code", value: "ZD270825078965J" }
];

const testingEquipment = [
  "High Voltage Tester 5KV",
  "500V Megger Tester",
  "Fluke 87-V Digital Multimeter",
  "Rish Clamp Meter 300A AC/DC",
  "Dial Torque Wrench 2-12Nm",
  "Surface Plate Granite Grade 0 630x400mm",
  "Digital Height Gauge 0-300mm",
  "Digital Vernier Callipers (3 nos)",
  "30-Degree Protector",
  "Digital Outside Micrometer 0-25mm",
  "Tong Tester",
  "Phase Sequence Meter"
];

export default function Credentials() {
  return (
    <Layout>
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-slate-900 to-slate-900" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Credentials & Certifications</h1>
          <p className="text-xl text-gray-300">
            Uncompromising commitment to quality, safety, and industry standards.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-10">
            <ShieldCheck className="text-primary w-8 h-8" />
            <h2 className="text-3xl font-heading font-bold text-slate-900">Global Certifications</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`bg-white p-8 rounded-xl shadow-sm border-t-4 ${cert.color} hover:shadow-md transition-shadow`}
              >
                <h3 className="font-heading font-bold text-2xl text-slate-900 mb-2">{cert.name}</h3>
                <p className="text-slate-600 font-medium mb-4">{cert.desc}</p>
                <div className="text-sm bg-slate-50 p-3 rounded text-slate-700 font-mono">
                  Cert No: {cert.certNo}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Registrations */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <FileText className="text-[hsl(2,77%,45%)] w-8 h-8" />
                <h2 className="text-3xl font-heading font-bold text-slate-900">Legal Registrations</h2>
              </div>
              <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                {registrations.map((reg, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b border-slate-200 last:border-0 hover:bg-slate-100 transition-colors">
                    <span className="font-semibold text-slate-700">{reg.label}</span>
                    <span className="font-mono text-slate-900 bg-white px-3 py-1 rounded border border-slate-200 mt-2 sm:mt-0">{reg.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testing Equipment */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Microscope className="text-[hsl(133,65%,29%)] w-8 h-8" />
                <h2 className="text-3xl font-heading font-bold text-slate-900">Testing Equipment</h2>
              </div>
              <p className="text-slate-600 mb-6">We maintain a rigorous quality control process supported by highly calibrated testing instruments.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {testingEquipment.map((eq, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-[hsl(133,65%,29%)] shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm font-medium">{eq}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Registration */}
      <section className="py-20 bg-primary/5 border-t-2 border-primary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Registered Vendor</h2>
            <p className="text-lg text-slate-600">We are proudly registered as an approved vendor for leading industrial corporations.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["Vishay Components India", "Indo Rama Synthetics", "Dalmia Polypro Industries", "Shubhada Polymers", "Bedmutha Industries", "Endurance Technologies"].map((vendor, i) => (
              <div key={i} className="bg-white px-6 py-4 rounded-full shadow-sm border border-slate-100 font-semibold text-slate-800">
                {vendor}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
