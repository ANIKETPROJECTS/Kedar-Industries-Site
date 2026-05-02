import { Layout } from "@/components/layout";
import { Building2, Users, Trophy, ChevronDown, ChevronUp, MapPin, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp, slideInLeft,
  staggerContainer, staggerItem, staggerFast, popIn, viewportOnce
} from "@/lib/animations";

const majorClients = [
  {
    name: "Vishay Components India Pvt Ltd",
    loc: "Pune, Maharashtra",
    type: "Global Technology Partner",
    color: "border-primary",
    accentColor: "text-primary",
    desc: "Authorised system integrator and line production partner. Kedar Industries has been producing capacitor components for Vishay since FY 2022-23 on a continuous basis.",
    orders: [
      "Ongoing line production for capacitor parts (FY 2022-23 to present)",
      "690V WECS Capacitors — 200-set export order",
      "APFC, RTPFC, Passive Harmonic Filter integrations",
    ],
    since: "FY 2022-23"
  },
  {
    name: "Mahindra & Mahindra",
    loc: "Chakan & Nashik, Maharashtra",
    type: "Automotive Major",
    color: "border-[hsl(2,77%,45%)]",
    accentColor: "text-[hsl(2,77%,45%)]",
    desc: "One of India's largest automotive groups, Mahindra relies on Kedar Industries for critical electrical infeed panels across multiple plants.",
    orders: [
      "4000A In Feed Unit — 01 Set (Nashik)",
      "800A In Feed Unit — 04 Sets (Chakan)",
      "400A In Feed Unit — 06 Sets (Chakan) + 03 Sets (Nashik)",
    ],
    since: "FY 2021-22"
  },
  {
    name: "Endurance Technologies",
    loc: "Chh. Sambhajinagar, Maharashtra",
    type: "Auto Components Leader",
    color: "border-[hsl(133,65%,29%)]",
    accentColor: "text-[hsl(133,65%,29%)]",
    desc: "A leading manufacturer of aluminium die-cast components for the automotive industry, supplied with real-time power factor correction solutions.",
    orders: [
      "1200 KVAR RTPFC Panel — 01 Set",
    ],
    since: "FY 2023-24"
  },
  {
    name: "Bedmutha Industries Limited",
    loc: "Dhule, Maharashtra",
    type: "Steel Wire Manufacturer",
    color: "border-blue-500",
    accentColor: "text-blue-600",
    desc: "A major steel and wire product manufacturer, supplied with the largest single PCC panel in Kedar's history.",
    orders: [
      "7400A PCC Panel — 01 Set",
      "3200A PDB Panel — 02 Sets",
      "2000A PDB Panel — 02 Sets",
      "1000A PDB Panel — 01 Set",
    ],
    since: "FY 2023-24"
  },
];

const industrialClients = [
  { name: "KOSO India Pvt Ltd", loc: "Nashik", orders: "630A & 800A In Feed Units — 08 Sets" },
  { name: "Kimplas Piping Systems Pvt Ltd", loc: "Nashik", orders: "630A In Feed Unit — 01 Set" },
  { name: "Bunts Tools Pvt Ltd", loc: "Nashik", orders: "250A & 160A In Feed Units — 06 Sets" },
  { name: "Krishna Pens Pvt Ltd", loc: "Nashik", orders: "250A & 400A In Feed Units — 06 Sets" },
  { name: "Supreme Industries", loc: "Nashik", orders: "160A & 250A In Feed Units — 02 Sets" },
  { name: "Raghavendra Engineering Works", loc: "Nashik", orders: "160A In Feed Unit — 04 Sets" },
  { name: "Surya Electro Multi Services Pvt Ltd", loc: "Dhule", orders: "3200A Adaptor Box — 01 Set" },
  { name: "Patco Precision Components Pvt Ltd", loc: "Nashik", orders: "630A In Feed Unit — 03 Sets" },
  { name: "Abhijeet Techno-Plast (India) Pvt Ltd", loc: "Nashik", orders: "1000A In Feed Unit — 01 Set" },
  { name: "Innova Rubbers", loc: "Nashik", orders: "630A, 800A & 1000A In Feed Units — 07 Sets" },
  { name: "Chanduka Hitech Steel Pvt Ltd", loc: "Jamshedpur", orders: "2225 KVAR Hybrid Panel — 01 Set" },
  { name: "TDK India Private Limited", loc: "Nashik", orders: "400A PDB Panels — 02 Sets + 200A UPS Panels" },
  { name: "Shubhada Polymers Products Pvt Ltd", loc: "Nashik", orders: "1000A In Feed Units + Heater Panels — Multiple Sets" },
  { name: "Rohini Industries", loc: "Nashik", orders: "250A PDB Panel — 01 Set" },
  { name: "Rafle Engineering", loc: "Nashik", orders: "250A PDB Panel — 01 Set" },
  { name: "Dalmia Polypro Industries Pvt Ltd", loc: "Nashik", orders: "1200A Busbar Junction Box, 500A Junction Box, 630A MCCB Box" },
  { name: "Renuka Industries", loc: "Nashik", orders: "2000A In Feed Unit — 01 Set" },
  { name: "Indo Rama Synthetics (India) Ltd", loc: "Pan India", orders: "Registered Vendor" },
];

const residentialClients = [
  { name: "Shah Residence", loc: "Napean Sea Road, Mumbai", orders: "50 kVAR Static Var Generator (SVG) — 02 Sets" },
  { name: "Bafna Bungalow", loc: "Wagholi, Pune", orders: "Main LT Panels, UPS Panel, Garage Panel, DG Output Panel — 05 Sets total" },
  { name: "Sudarshan Chemical Industries Ltd", loc: "Pune", orders: "125 kVAR Plus Static Var Generator (SVG) — 01 Set" },
];

const consultants = [
  "Dr. B.E. Kushare & Associates",
  "ERA Design Consultancy",
  "Beratung Consultants Private Limited",
  "Nashwin Electric Pvt Ltd",
  "Vishay Components India Pvt Ltd",
];

function MajorClientCard({ client, index }: { client: typeof majorClients[0], index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      variants={index % 2 === 0 ? fadeLeft : fadeRight}
      className={`bg-white rounded-2xl shadow-sm border-l-4 ${client.color} border border-slate-100 hover:shadow-xl transition-all duration-300 overflow-hidden`}
    >
      <div
        className="p-8 cursor-pointer flex items-start justify-between gap-4"
        onClick={() => setExpanded(!expanded)}
        data-testid={`client-card-${index}`}
      >
        <div className="flex-1">
          <span className={`text-xs font-bold uppercase tracking-widest ${client.accentColor} mb-2 block`}>{client.type}</span>
          <h3 className="font-heading font-bold text-2xl text-slate-900 mb-1">{client.name}</h3>
          <p className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
            <MapPin className="w-3.5 h-3.5" /> {client.loc}
          </p>
        </div>
        <button className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${expanded ? "bg-primary text-primary-foreground" : "bg-slate-100 text-slate-600"}`}>
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-8 pt-0 border-t border-slate-100">
              <p className="text-slate-600 leading-relaxed mb-5 mt-4">{client.desc}</p>
              <div className="bg-slate-50 rounded-xl p-5">
                <p className="flex items-center gap-2 font-bold text-slate-900 mb-3">
                  <Package className="w-4 h-4 text-primary" /> Orders Delivered
                </p>
                <ul className="space-y-2">
                  {client.orders.map((order, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                      <span className={`w-1.5 h-1.5 rounded-full ${client.accentColor.replace("text-", "bg-")} mt-1.5 shrink-0`} />
                      {order}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-slate-500 font-medium uppercase tracking-wide">Client Since: {client.since}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Clients() {
  return (
    <Layout>
      <section className="bg-slate-900 text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/hero.png" alt="Industrial Background" className="w-full h-full object-cover mix-blend-luminosity" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <motion.span variants={fadeDown} initial="hidden" animate="show" className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            30+ Industrial Partners
          </motion.span>
          <motion.h1 variants={blurIn} initial="hidden" animate="show" className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Our Valued Clients
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="text-xl text-gray-300">
            Trusted by industry leaders across automotive, chemicals, steel, and energy sectors to deliver precision, quality, and scale.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">

          {/* Tier 1 Clients */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="text-primary w-7 h-7" />
              <h2 className="text-3xl font-heading font-bold text-slate-900">Major Corporate Partners</h2>
            </div>
            <p className="text-slate-600 ml-10 mb-10">Click any card to see full order history and details.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-2 gap-6 mb-24"
          >
            {majorClients.map((client, i) => (
              <MajorClientCard key={i} client={client} index={i} />
            ))}
          </motion.div>

          {/* Industrial Clients */}
          <motion.div variants={slideInLeft} initial="hidden" whileInView="show" viewport={viewportOnce} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="text-[hsl(2,77%,45%)] w-7 h-7" />
              <h2 className="text-3xl font-heading font-bold text-slate-900">Industrial Clients</h2>
            </div>
            <p className="text-slate-600 ml-10">Serving manufacturers across Nashik, Dhule, Jamshedpur, and beyond.</p>
          </motion.div>

          <motion.div
            variants={staggerFast}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-24"
          >
            {industrialClients.map((client, i) => (
              <motion.div key={i} variants={scaleIn}
                className="bg-white p-5 rounded-xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all duration-300 group">
                <p className="font-bold text-slate-900 group-hover:text-primary transition-colors mb-1">{client.name}</p>
                <p className="flex items-center gap-1 text-xs text-slate-400 font-medium mb-2">
                  <MapPin className="w-3 h-3" /> {client.loc}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2 mt-2">{client.orders}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Residential & Consultants */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
                <div className="flex items-center gap-3 mb-8">
                  <Building2 className="text-[hsl(133,65%,29%)] w-7 h-7" />
                  <h2 className="text-2xl font-heading font-bold text-slate-900">Residential & Commercial</h2>
                </div>
                <div className="space-y-4">
                  {residentialClients.map((c, i) => (
                    <motion.div key={i} variants={popIn} initial="hidden" whileInView="show" viewport={viewportOnce}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white p-5 rounded-xl border border-slate-200 hover:border-green-400/40 hover:shadow-md transition-all">
                      <p className="font-bold text-slate-900 mb-1">{c.name}</p>
                      <p className="flex items-center gap-1 text-xs text-slate-400 mb-2"><MapPin className="w-3 h-3" /> {c.loc}</p>
                      <p className="text-xs text-slate-600">{c.orders}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div>
              <motion.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce}>
                <div className="flex items-center gap-3 mb-8">
                  <Users className="text-slate-700 w-7 h-7" />
                  <h2 className="text-2xl font-heading font-bold text-slate-900">Consultants Worked With</h2>
                </div>
                <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={viewportOnce} className="flex flex-col gap-3">
                  {consultants.map((consultant, i) => (
                    <motion.div key={i} variants={flipUp}
                      className="bg-white px-5 py-4 rounded-xl border border-slate-200 font-semibold text-slate-800 hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      {consultant}
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

