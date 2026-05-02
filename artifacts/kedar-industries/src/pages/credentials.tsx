import { Layout } from "@/components/layout";
import { CheckCircle2, ShieldCheck, FileText, Microscope, Award, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp, slideInLeft,
  staggerContainer, staggerItem, staggerFast, popIn, viewportOnce
} from "@/lib/animations";

const certifications = [
  {
    name: "ISO 9001:2015",
    short: "Quality Management",
    desc: "Demonstrates Kedar Industries' commitment to consistent quality management systems. Every product manufactured adheres to internationally defined quality standards across the entire production workflow.",
    certNo: "23UQAJ9403",
    issuer: "QAMS Certification",
    color: "border-primary",
    iconColor: "text-primary",
    bg: "bg-amber-50",
  },
  {
    name: "ISO 45001:2018",
    short: "Occupational Health & Safety",
    desc: "This certification confirms that Kedar Industries operates a safe and healthy workplace, proactively managing occupational hazards and ensuring the well-being of every team member.",
    certNo: "23UOAJ9603",
    issuer: "QAMS Certification",
    color: "border-[hsl(133,65%,29%)]",
    iconColor: "text-[hsl(133,65%,29%)]",
    bg: "bg-green-50",
  },
  {
    name: "ISO 14001:2015",
    short: "Environmental Management",
    desc: "Kedar Industries maintains an environmental management system that minimises waste, reduces pollution, and ensures operations are environmentally responsible and sustainable.",
    certNo: "23UEAJ9503",
    issuer: "QAMS Certification",
    color: "border-[hsl(133,65%,29%)]",
    iconColor: "text-[hsl(133,65%,29%)]",
    bg: "bg-green-50",
  },
  {
    name: "IATF 16949:2016",
    short: "Automotive Quality Management",
    desc: "The international standard for automotive quality management systems. Achieving this certification places Kedar Industries in an elite class of manufacturers capable of serving global automotive supply chains.",
    certNo: "23UABF1903",
    issuer: "QAMS Certification",
    color: "border-[hsl(2,77%,45%)]",
    iconColor: "text-[hsl(2,77%,45%)]",
    bg: "bg-red-50",
  },
  {
    name: "ZED Silver",
    short: "MSME Sustainable Certification",
    desc: "ZED (Zero Defect Zero Effect) Silver certification from MSME is awarded to manufacturers demonstrating excellent quality practices with minimal environmental impact. This is a prestigious national recognition.",
    certNo: "27102025_619613",
    issuer: "MSME, Government of India",
    color: "border-primary",
    iconColor: "text-primary",
    bg: "bg-amber-50",
  },
];

const registrations = [
  { label: "GST No", value: "27CLYPP3257R1ZR", desc: "Goods & Services Tax Registration" },
  { label: "MSME (Udyog Aadhar)", value: "MH23A0036687", desc: "Micro, Small & Medium Enterprise Registration" },
  { label: "Udyam Certificate", value: "UDYAM-MH-23-0025607", desc: "Government of India MSME Udyam Portal" },
  { label: "PAN", value: "CLYPP3257R", desc: "Permanent Account Number — Income Tax" },
  { label: "TAN", value: "NSKS41290E", desc: "Tax Deduction Account Number" },
  { label: "Factory Act License", value: "1920600313117041", desc: "Maharashtra State License" },
  { label: "PF No", value: "KDNSK3920716000", desc: "Provident Fund Registration" },
  { label: "ESI No", value: "36000276010000999", desc: "Employees' State Insurance Registration" },
  { label: "IEC", value: "ZD270825078965J", desc: "Importer-Exporter Code — DGFT" },
];

const testingEquipment = [
  { name: "High Voltage Tester 5KV", qty: "01 No.", purpose: "Insulation and dielectric strength testing of panels" },
  { name: "500V Megger Tester", qty: "01 No.", purpose: "Insulation resistance measurement" },
  { name: "Fluke 87-V Digital Multimeter", qty: "01 No.", purpose: "Precision voltage, current, and resistance measurement" },
  { name: "Rish Clamp Meter 300A AC/DC", qty: "01 No.", purpose: "Non-contact current measurement" },
  { name: "Dial Torque Wrench 2-12 Nm", qty: "01 No.", purpose: "Ensuring correct fastener torque on bus bars and terminals" },
  { name: "Surface Plate Granite Grade 0", qty: "01 No.", purpose: "Reference flat for dimensional inspection (630 x 400mm)" },
  { name: "Digital Height Gauge 0-300mm", qty: "01 No.", purpose: "Precise height measurement (LC: 0.01mm)" },
  { name: "Digital Vernier Callipers", qty: "03 Nos.", purpose: "Dimensional inspection of machined parts and components" },
  { name: "30-Degree Protector", qty: "01 No.", purpose: "Angular measurement and verification" },
  { name: "Digital Outside Micrometer 0-25mm", qty: "01 No.", purpose: "Precise external dimension measurement" },
  { name: "Tong Tester", qty: "01 No.", purpose: "Clamp-style current and voltage measurement" },
  { name: "Phase Sequence Meter", qty: "01 No.", purpose: "Verifying correct phase sequence before energizing panels" },
];

const registeredVendors = [
  { name: "Vishay Components India Pvt Ltd", relation: "System Integrator & Line Producer" },
  { name: "Indo Rama Synthetics (India) Limited", relation: "Approved Vendor" },
  { name: "Dalmia Polypro Industries Pvt Ltd", relation: "Approved Vendor" },
  { name: "Shubhada Polymers Products (Pvt.) Ltd.", relation: "Approved Vendor" },
  { name: "Bedmutha Industries Limited", relation: "Approved Vendor" },
  { name: "Endurance Technologies", relation: "Approved Vendor" },
];

function CertCard({ cert, index }: { cert: typeof certifications[0], index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      variants={index % 2 === 0 ? flipUp : scaleIn}
      className={`bg-white rounded-xl shadow-sm border-t-4 ${cert.color} hover:shadow-lg transition-all duration-300 overflow-hidden`}
    >
      <div className="p-7 cursor-pointer" onClick={() => setExpanded(!expanded)} data-testid={`cert-card-${index}`}>
        <div className={`w-12 h-12 ${cert.bg} rounded-xl flex items-center justify-center mb-4`}>
          <Award className={`w-6 h-6 ${cert.iconColor}`} />
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading font-bold text-2xl text-slate-900 mb-1">{cert.name}</h3>
            <p className="text-slate-600 font-medium">{cert.short}</p>
          </div>
          <button className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors mt-1 ${expanded ? "bg-primary text-primary-foreground" : "bg-slate-100 text-slate-500"}`}>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-7 pb-7 pt-0 border-t border-slate-100">
              <p className="text-slate-600 leading-relaxed mb-4 mt-4 text-sm">{cert.desc}</p>
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-slate-500 uppercase tracking-wide font-medium">Certificate Number</p>
                  <p className="font-mono text-slate-900 font-bold">{cert.certNo}</p>
                  <p className="text-xs text-slate-500 mt-1">Issuer: {cert.issuer}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Credentials() {
  return (
    <Layout>
      <section className="bg-slate-900 text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_hsl(40,100%,55%)_0%,_transparent_70%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <motion.span variants={fadeDown} initial="hidden" animate="show" className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            5 Active Certifications
          </motion.span>
          <motion.h1 variants={blurIn} initial="hidden" animate="show" className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Credentials & Certifications
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="text-xl text-gray-300">
            Uncompromising commitment to quality, safety, environment, and industry standards — verified by international bodies.
          </motion.p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={slideInLeft} initial="hidden" whileInView="show" viewport={viewportOnce} className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-primary w-8 h-8" />
            <h2 className="text-3xl font-heading font-bold text-slate-900">Global Certifications</h2>
          </motion.div>
          <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-slate-600 mb-10 ml-11">
            Click any certification to expand full details and certificate number.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {certifications.map((cert, i) => (
              <CertCard key={i} cert={cert} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Registrations */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce} className="flex items-center gap-3 mb-8">
                <FileText className="text-[hsl(2,77%,45%)] w-8 h-8" />
                <h2 className="text-3xl font-heading font-bold text-slate-900">Legal Registrations</h2>
              </motion.div>
              <motion.div
                variants={staggerFast}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden divide-y divide-slate-200"
              >
                {registrations.map((reg, i) => (
                  <motion.div key={i} variants={staggerItem} className="flex flex-col sm:flex-row sm:items-start justify-between p-4 hover:bg-slate-100 transition-colors group">
                    <div className="flex-1">
                      <span className="font-semibold text-slate-900 block">{reg.label}</span>
                      <span className="text-xs text-slate-500">{reg.desc}</span>
                    </div>
                    <span className="font-mono text-slate-900 bg-white px-3 py-1.5 rounded border border-slate-200 mt-2 sm:mt-0 text-sm shrink-0 ml-4 shadow-sm">
                      {reg.value}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div>
              <motion.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="flex items-center gap-3 mb-8">
                <Microscope className="text-[hsl(133,65%,29%)] w-8 h-8" />
                <h2 className="text-3xl font-heading font-bold text-slate-900">Testing Equipment</h2>
              </motion.div>
              <motion.p variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-slate-600 mb-6">
                12 calibrated instruments covering electrical, dimensional, and mechanical verification.
              </motion.p>
              <motion.div
                variants={staggerFast}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="space-y-3"
              >
                {testingEquipment.map((eq, i) => (
                  <motion.div key={i} variants={i % 2 === 0 ? fadeLeft : fadeRight}
                    className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-green-300/60 hover:bg-green-50/30 transition-all group">
                    <CheckCircle2 className="w-5 h-5 text-[hsl(133,65%,29%)] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-slate-900 font-semibold text-sm">{eq.name} <span className="text-slate-400 font-normal ml-1">({eq.qty})</span></p>
                      <p className="text-slate-500 text-xs mt-0.5">{eq.purpose}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Registered Vendor */}
      <section className="py-24 bg-primary/5 border-t-2 border-primary/20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Registered Vendor</h2>
            <p className="text-lg text-slate-600">Kedar Industries is an approved and registered vendor for these leading industrial corporations.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {registeredVendors.map((vendor, i) => (
              <motion.div key={i} variants={popIn}
                className="bg-white px-6 py-5 rounded-xl shadow-sm border border-slate-100 hover:border-primary/40 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900 mb-1">{vendor.name}</p>
                    <p className="text-xs text-primary font-semibold uppercase tracking-wide">{vendor.relation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

