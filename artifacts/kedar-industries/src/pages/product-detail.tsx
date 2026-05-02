import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, Zap, ArrowRight, Package, Settings, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp, slideInLeft, slideInRight,
  staggerContainer, staggerItem, staggerFast, popIn, viewportOnce
} from "@/lib/animations";

const productsData: Record<string, any> = {
  "power-control-centres": {
    title: "Power Control Centres (PCC)",
    subtitle: "High-capacity power distribution for heavy industry",
    image: "/products/pcc.png",
    badge: "Up to 7400A",
    badgeColor: "bg-primary",
    overview: "PCC panels are the core of an electrical distribution system, used to distribute power from a main source to various loads in industrial settings. Kedar Industries designs, manufactures, and tests complete, robust PCC panels tailored to high-demand environments. Each panel is custom-engineered to the client's exact amperage, busbar configuration, and metering requirements.",
    features: [
      "High amperage handling (up to 7400A)",
      "Robust sheet steel construction with powder coating",
      "Premium quality breakers, contactors, and isolators",
      "High-conductivity copper/aluminium busbar systems",
      "Advanced metering, SCADA-ready instrumentation",
      "Custom compartmentalized modular design",
      "Short-circuit withstand rated busbars",
      "IP-rated enclosures available",
    ],
    specs: [
      { param: "Maximum Current Rating", value: "Up to 7400A" },
      { param: "Voltage Rating", value: "Up to 690V AC" },
      { param: "Busbar Material", value: "Copper / Aluminium" },
      { param: "Construction", value: "Sheet Steel, Powder Coated" },
      { param: "Protection Standard", value: "IP42 / IP54 (custom)" },
      { param: "Standards", value: "IEC 60439-1" },
    ],
    applications: "Large industrial plants, steel mills, polymer factories, automotive manufacturing, and large commercial complexes.",
    clientRef: "Bedmutha Industries, Dhule — 7400A PCC Panel (01 Set)",
    color: "text-primary",
    accentBg: "bg-amber-50",
    otherClients: ["M&M Chakan (800A)", "M&M Nashik (4000A)", "KOSO India (630A)", "Innova Rubbers (1000A)"],
  },
  "motor-control-centres": {
    title: "Motor Control Centres (MCC)",
    subtitle: "Centralized motor management for industrial operations",
    image: "/products/mcc.png",
    badge: "Multi-Motor Control",
    badgeColor: "bg-[hsl(2,77%,45%)]",
    overview: "MCC panels are designed to control multiple electric motors from a central location in industrial environments. They offer centralized monitoring and control, significantly improving operational safety, energy efficiency, and maintenance convenience. Kedar Industries builds both fixed and draw-out type MCCs to suit any plant topology.",
    features: [
      "Individual motor starter compartments",
      "Thermal and magnetic protection relays per motor",
      "Integrated metering for each motor module",
      "Draw-out and fixed type designs available",
      "Seamless integration with PCC systems",
      "High short-circuit withstand capacity",
      "Bus coupler and section isolators",
      "Optional PLC/SCADA integration",
    ],
    specs: [
      { param: "Motor Rating Range", value: "0.37 kW to 500+ kW" },
      { param: "Starter Type", value: "DOL, Star-Delta, Soft Starter, VFD" },
      { param: "Incoming Supply", value: "Up to 630A" },
      { param: "Protection", value: "IP42 / IP54" },
      { param: "Control Voltage", value: "110V AC / 24V DC" },
      { param: "Standards", value: "IEC 60439-1" },
    ],
    applications: "Manufacturing plants, process industries, water treatment facilities, and conveyor systems.",
    clientRef: "Multiple industrial clients in MIDC Ambad, Nashik",
    color: "text-[hsl(2,77%,45%)]",
    accentBg: "bg-red-50",
    otherClients: ["Kimplas Piping", "Bunts Tools", "Krishna Pens", "Supreme Industries"],
  },
  "apfc-rtpfc-panels": {
    title: "Power Factor Panels",
    subtitle: "APFC, RTPFC & HPFC — Intelligent power quality correction",
    image: "/products/apfc.png",
    badge: "Vishay Integrator",
    badgeColor: "bg-[hsl(133,65%,29%)]",
    overview: "We manufacture a comprehensive range of Power Factor Correction panels to improve energy efficiency and eliminate utility penalties. As a trusted system integrator for Vishay Components India, we deliver APFC, RTPFC, and Hybrid solutions using Vishay's premium capacitors and power quality components. Our panels support real-time correction for highly dynamic loads.",
    features: [
      "APFC (Automatic): Automatically switches capacitor banks based on load changes",
      "RTPFC (Real Time): Ultra-fast thyristor-switched capacitor banks for dynamic loads",
      "HPFC (Hybrid): Combines capacitor banks with active harmonic filters",
      "Intelligent microprocessor-based controllers",
      "Heavy-duty Vishay capacitor banks",
      "Contactorless thyristor switching for fast response",
      "Automatic alarm and protection functions",
      "Energy meter with data logging",
    ],
    specs: [
      { param: "Correction Range", value: "25 KVAR to 2225 KVAR+" },
      { param: "Response Time (RTPFC)", value: "< 20ms" },
      { param: "Controller", value: "Vishay / Nokian Smart Controller" },
      { param: "Harmonic Protection", value: "Detuned Reactors (7%, 14%)" },
      { param: "Switching", value: "Contactor / Thyristor" },
      { param: "Standards", value: "IEC 60831, IEC 60439" },
    ],
    applications: "Any industrial or commercial facility facing low power factor penalties or highly fluctuating loads — especially with VFDs and induction motors.",
    clientRef: "Endurance Technologies (1200 KVAR RTPFC) | Chanduka Hitech Steel (2225 KVAR Hybrid)",
    color: "text-[hsl(133,65%,29%)]",
    accentBg: "bg-green-50",
    otherClients: ["Chanduka Hitech Steel (2225 KVAR Hybrid)", "Shah Residence Mumbai (50 KVAR SVG)", "Bafna Bungalow Pune"],
  },
  "passive-harmonic-filter": {
    title: "Passive Harmonic Filter Panels",
    subtitle: "Tuned LC circuits for clean power quality",
    image: "/products/phf.png",
    badge: "Power Quality",
    badgeColor: "bg-blue-600",
    overview: "Passive Harmonic Filters mitigate harmonic distortion in electrical systems using tuned LC circuits without the need for active electronic switching components. They are essential for protecting sensitive equipment from power quality issues and for meeting IEEE 519 harmonic limits. Kedar Industries serves as a system integrator for Vishay PHF products.",
    features: [
      "Tuned LC circuits for specific harmonic orders (5th, 7th, 11th)",
      "Reduces Total Harmonic Distortion (THD) to acceptable levels",
      "Reduces overall energy losses from harmonic currents",
      "Extends the life of transformers and motors",
      "Prevents nuisance tripping of protective relays",
      "Vishay PHF product system integration",
      "No active electronics — high reliability",
      "Compliant with IEEE 519 harmonic standards",
    ],
    specs: [
      { param: "Filter Type", value: "Passive Tuned / Band-Pass" },
      { param: "Harmonic Orders", value: "5th, 7th, 11th, 13th" },
      { param: "THD Reduction", value: "Up to 80% reduction" },
      { param: "Voltage Rating", value: "415V / 690V" },
      { param: "Cooling", value: "Natural / Forced Air" },
      { param: "Standards", value: "IEEE 519, IEC 61000-3" },
    ],
    applications: "Facilities with heavy non-linear loads like VFDs, welding equipment, arc furnaces, and UPS systems.",
    clientRef: "Sudarshan Chemical Industries, Pune (125 KVAR Plus SVG — 01 Set)",
    color: "text-blue-600",
    accentBg: "bg-blue-50",
    otherClients: ["Sudarshan Chemical Industries", "Shah Residence Mumbai"],
  },
  "mv-capacitor-panels": {
    title: "MV Capacitor Panels & Box Capacitors",
    subtitle: "Medium voltage capacitor solutions and aluminium box fabrication",
    image: "/products/mv-capacitor.png",
    badge: "Up to 11kV",
    badgeColor: "bg-slate-700",
    overview: "We specialize in Medium Voltage Capacitor Panels (up to 11kV) and the precision fabrication of Aluminium Box Type Capacitors. Our manufacturing includes complete assembly, wiring, and testing to stringent standards. We also undertake MV and LV capacitor part fabrications for leading component manufacturers, including export-quality orders.",
    features: [
      "Medium Voltage support up to 11kV",
      "Aluminium Box Type Capacitor precision fabrication",
      "Capacitor component assembly and wiring",
      "MV and LV capacitor part fabrications",
      "Export quality manufacturing capabilities",
      "Wind Energy Conversion System (WECS) capacitors",
      "Rigorous dimensional and electrical testing",
      "Custom enclosure and terminal configurations",
    ],
    specs: [
      { param: "Voltage Range", value: "LV (415V) to 11kV MV" },
      { param: "Capacitor Type", value: "Aluminium Box, Cylindrical" },
      { param: "Export Capability", value: "Confirmed (Vishay 690V WECS)" },
      { param: "Testing", value: "HV Tester 5KV, Megger, Capacitance Bridge" },
      { param: "Assembly", value: "Clean Room Compatible" },
      { param: "Standards", value: "IEC 60831, IEC 60143" },
    ],
    applications: "High voltage distribution networks, wind energy conversion systems (WECS), and heavy industries requiring MV power factor correction.",
    clientRef: "Vishay Components India — 690V WECS Capacitors (200-Set Export Order)",
    color: "text-slate-800",
    accentBg: "bg-slate-100",
    otherClients: ["Vishay — Export 200 Sets", "Ongoing line production"],
  },
  "soldering-brazing": {
    title: "Soldering & Brazing Services",
    subtitle: "Precision copper-to-brass fabrication for electronic components",
    image: "/products/soldering-brazing.png",
    badge: "Line Production",
    badgeColor: "bg-orange-600",
    overview: "Beyond panel manufacturing, Kedar Industries provides high-precision Copper to Brass Soldering and Induction/Silver Brazing services. We run dedicated line production for major electronic component manufacturers, including Vishay Components India. Every joint is quality-controlled for mechanical strength and electrical conductivity.",
    features: [
      "Precision Copper to Brass Soldering (soft soldering)",
      "Copper to Brass Induction Brazing",
      "Copper to Brass Silver Brazing (high-temperature)",
      "Dedicated production line setup",
      "Strict thermal process quality control",
      "Visual and dimensional inspection per piece",
      "Fabrication for capacitor internal components",
      "Scalable batch production capability",
    ],
    specs: [
      { param: "Process Type", value: "Soft Solder / Induction Braze / Silver Braze" },
      { param: "Materials", value: "Copper, Brass, Silver Alloy" },
      { param: "Temperature Range", value: "200°C – 900°C (process dependent)" },
      { param: "Production Type", value: "Batch & Continuous Line" },
      { param: "Inspection", value: "100% Visual + Dimensional" },
      { param: "Client", value: "Vishay Components India (Ongoing since FY 22-23)" },
    ],
    applications: "Capacitor manufacturing, electrical component assembly, and custom electrical fabrications for the electronics industry.",
    clientRef: "Vishay Components India, Pune (Ongoing line production since FY 2022-23)",
    color: "text-[hsl(2,77%,45%)]",
    accentBg: "bg-red-50",
    otherClients: ["Vishay — Ongoing since FY 2022-23"],
  },
};

const allProductLinks = [
  { id: "power-control-centres", title: "Power Control Centres" },
  { id: "motor-control-centres", title: "Motor Control Centres" },
  { id: "apfc-rtpfc-panels", title: "Power Factor Panels" },
  { id: "passive-harmonic-filter", title: "Passive Harmonic Filters" },
  { id: "mv-capacitor-panels", title: "MV Capacitor Panels" },
  { id: "soldering-brazing", title: "Soldering & Brazing" },
];

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = productsData[params.id];

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link href="/products">Return to Products</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const related = allProductLinks.filter(p => p.id !== params.id);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover mix-blend-luminosity blur-sm scale-110" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 to-slate-900/60" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div variants={fadeDown} initial="hidden" animate="show">
            <Link href="/products" className="inline-flex items-center text-slate-400 hover:text-primary transition-colors mb-6 font-medium text-sm">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Products
            </Link>
          </motion.div>
          <motion.span variants={popIn} initial="hidden" animate="show"
            className={`inline-block ${product.badgeColor} text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4`}>
            {product.badge}
          </motion.span>
          <motion.h1 variants={blurIn} initial="hidden" animate="show" className="text-4xl md:text-5xl font-heading font-bold max-w-4xl mb-3">
            {product.title}
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="text-gray-400 text-lg max-w-2xl">
            {product.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Image + Specs Side */}
            <motion.div variants={slideInLeft} initial="hidden" whileInView="show" viewport={viewportOnce} className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden border-2 border-slate-100 shadow-xl sticky top-32">
                <img src={product.image} alt={product.title} className="w-full h-auto aspect-[4/3] object-cover" />
                <div className={`${product.accentBg} p-6 border-t border-slate-100`}>
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Zap className={`w-4 h-4 ${product.color}`} /> Reference Project
                  </h4>
                  <p className="text-slate-700 text-sm leading-relaxed">{product.clientRef}</p>
                </div>

                {product.otherClients && (
                  <div className="p-6 border-t border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-slate-500" /> Also Delivered To
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.otherClients.map((c: string, i: number) => (
                        <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full font-medium">{c}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-6 border-t border-slate-100">
                  <Button asChild size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                    <Link href="/contact">Request a Quote</Link>
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Text Side */}
            <div className="lg:col-span-3">
              <motion.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="mb-10">
                <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4 border-b-2 border-primary/30 pb-2 inline-block">Overview</h2>
                <p className="text-lg text-slate-700 leading-relaxed">{product.overview}</p>
              </motion.div>

              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mb-10">
                <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 border-b-2 border-primary/30 pb-2 inline-block">Key Features</h2>
                <motion.ul variants={staggerContainer} initial="hidden" whileInView="show" viewport={viewportOnce} className="space-y-3">
                  {product.features.map((feature: string, idx: number) => (
                    <motion.li key={idx} variants={staggerItem} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${product.color}`} />
                      <span className="text-slate-700">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              {/* Specs Table */}
              {product.specs && (
                <motion.div variants={flipUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mb-10">
                  <h2 className="text-2xl font-heading font-bold text-slate-900 mb-5 border-b-2 border-primary/30 pb-2 inline-block flex items-center gap-2">
                    <Settings className={`w-5 h-5 ${product.color}`} /> Technical Specifications
                  </h2>
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    {product.specs.map((spec: { param: string; value: string }, i: number) => (
                      <div key={i} className={`flex items-center justify-between py-3 px-5 ${i % 2 === 0 ? "bg-slate-50" : "bg-white"} border-b border-slate-100 last:border-0`}>
                        <span className="font-semibold text-slate-700 text-sm">{spec.param}</span>
                        <span className="font-mono text-slate-900 text-sm font-bold">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              <motion.div variants={scaleIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="bg-slate-50 p-7 rounded-xl border border-slate-100 mb-10">
                <h2 className="text-xl font-heading font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Package className={`w-5 h-5 ${product.color}`} /> Applications
                </h2>
                <p className="text-slate-700 leading-relaxed">{product.applications}</p>
              </motion.div>

              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="pt-6 border-t border-slate-100">
                <h3 className="text-xl font-bold mb-4 text-slate-900">Interested in this product?</h3>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 font-bold">
                    <Link href="/contact">Request a Quote</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-slate-300 hover:border-primary hover:text-primary">
                    <Link href="/products">All Products <ArrowRight className="ml-2 w-4 h-4" /></Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2 variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce}
            className="text-2xl font-heading font-bold text-slate-900 mb-8">
            Explore Other Products
          </motion.h2>
          <motion.div
            variants={staggerFast}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {related.map((p, i) => (
              <motion.div key={p.id} variants={popIn}>
                <Link href={`/products/${p.id}`}
                  className="block bg-white rounded-xl border border-slate-200 p-4 text-center hover:border-primary/50 hover:shadow-md transition-all duration-200 group">
                  <p className="font-semibold text-slate-800 group-hover:text-primary transition-colors text-sm leading-tight">
                    {p.title}
                  </p>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary mx-auto mt-2 transition-colors" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

