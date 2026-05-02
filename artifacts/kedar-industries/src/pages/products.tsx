import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowRight, X, CheckCircle2, Zap, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp,
  staggerContainer, staggerItem, staggerFast, popIn, viewportOnce
} from "@/lib/animations";

const products = [
  {
    id: "power-control-centres",
    title: "Power Control Centres (PCC)",
    desc: "Robust panels designed to distribute power from a main source to various loads. Capable of handling high amperage up to 7400A.",
    image: "/products/pcc.png",
    badge: "Up to 7400A",
    badgeColor: "bg-primary text-primary-foreground",
    features: ["High amperage handling up to 7400A", "Robust sheet steel construction", "Premium breakers and contactors", "Copper/aluminium busbar systems", "Advanced metering and protection relays"],
    clientRef: "Bedmutha Industries (7400A PCC Panel)",
    applications: "Large industrial plants, steel mills, polymer factories, commercial complexes.",
  },
  {
    id: "motor-control-centres",
    title: "Motor Control Centres (MCC)",
    desc: "Comprehensive panels to control multiple electric motors, featuring individual starters, protection relays, and advanced metering.",
    image: "/products/mcc.png",
    badge: "Multi-Motor Control",
    badgeColor: "bg-[hsl(2,77%,45%)] text-white",
    features: ["Individual motor starter compartments", "Thermal & magnetic protection relays", "Integrated metering per module", "Draw-out and fixed type designs", "Seamless integration with PCC"],
    clientRef: "Multiple industrial clients in MIDC Ambad",
    applications: "Manufacturing plants, process industries, water treatment, conveyor systems.",
  },
  {
    id: "apfc-rtpfc-panels",
    title: "Power Factor Panels (APFC, RTPFC, HPFC)",
    desc: "Intelligent systems to automatically or in real-time improve power factor, reducing energy losses and utility penalties.",
    image: "/products/apfc.png",
    badge: "Vishay Integrator",
    badgeColor: "bg-[hsl(133,65%,29%)] text-white",
    features: ["APFC — Automatic capacitor bank switching", "RTPFC — Ultra-fast thyristor switched correction", "HPFC — Hybrid active + passive correction", "Microprocessor-based controllers", "Heavy-duty Vishay capacitors"],
    clientRef: "Endurance Technologies (1200 KVAR RTPFC)",
    applications: "Any industrial facility facing low power factor penalties or fluctuating loads.",
  },
  {
    id: "passive-harmonic-filter",
    title: "Passive Harmonic Filter Panels",
    desc: "Tuned LC circuits designed to reduce harmonic distortion in electrical systems, extending equipment life.",
    image: "/products/phf.png",
    badge: "Power Quality",
    badgeColor: "bg-blue-600 text-white",
    features: ["Tuned LC circuits for 5th, 7th, 11th harmonics", "Reduces overall energy losses", "Extends transformer and motor life", "Prevents nuisance breaker tripping", "Vishay PHF system integration"],
    clientRef: "Sudarshan Chemical Industries (125 KVAR Plus SVG)",
    applications: "Facilities with VFDs, welding equipment, and arc furnaces.",
  },
  {
    id: "mv-capacitor-panels",
    title: "MV Capacitor Panels & Box Capacitors",
    desc: "Medium Voltage Capacitor Panels up to 11kV and precision Aluminium Box Type Capacitors.",
    image: "/products/mv-capacitor.png",
    badge: "Up to 11kV",
    badgeColor: "bg-slate-700 text-white",
    features: ["Medium Voltage support up to 11kV", "Aluminium Box Type Capacitor fabrication", "Precision capacitor component assembly", "MV and LV capacitor part fabrications", "Export quality manufacturing"],
    clientRef: "Vishay (690V WECS Capacitors — 200 sets export)",
    applications: "High voltage distribution networks, WECS, heavy industries.",
  },
  {
    id: "soldering-brazing",
    title: "Soldering & Brazing Services",
    desc: "Precision copper-to-brass soldering and induction brazing services, including ongoing line production for Vishay.",
    image: "/products/soldering-brazing.png",
    badge: "Line Production",
    badgeColor: "bg-orange-600 text-white",
    features: ["Copper to Brass Soldering", "Copper to Brass Induction / Silver Brazing", "Dedicated line production capability", "Strict quality-controlled thermal processes", "Capacitor component fabrication"],
    clientRef: "Vishay Components India (Ongoing since FY 2022-23)",
    applications: "Capacitor manufacturing, electrical component assembly, custom fabrications.",
  },
];

function ProductModal({ product, onClose }: { product: typeof products[0]; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative aspect-[16/7] overflow-hidden rounded-t-2xl">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            <div className="absolute bottom-4 left-6">
              <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${product.badgeColor} mb-2 inline-block`}>{product.badge}</span>
              <h2 className="text-white font-heading font-bold text-2xl">{product.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8">
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">{product.desc}</p>

            <h3 className="font-heading font-bold text-lg text-slate-900 mb-4">Key Features</h3>
            <ul className="space-y-3 mb-6">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-slate-700">{f}</span>
                </li>
              ))}
            </ul>

            <div className="bg-slate-50 rounded-xl p-4 mb-6 flex items-start gap-3">
              <Zap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900 text-sm">Reference Project</p>
                <p className="text-slate-600 text-sm">{product.clientRef}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                <Link href={`/products/${product.id}`}>
                  Full Product Details <ExternalLink className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1 border-slate-300">
                <Link href="/contact">Request Quote</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function ProductsOverview() {
  const [activeProduct, setActiveProduct] = useState<typeof products[0] | null>(null);

  return (
    <Layout>
      <section className="bg-slate-900 text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="/hero.png" alt="Industrial Panels" className="w-full h-full object-cover mix-blend-luminosity" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <motion.span variants={fadeDown} initial="hidden" animate="show" className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            6 Product Categories
          </motion.span>
          <motion.h1 variants={blurIn} initial="hidden" animate="show" className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Our Products & Services
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="text-xl text-gray-300">
            Engineered electrical solutions for precision, safety, and industrial reliability. Click any product to explore details.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-12">
            <p className="text-slate-600 text-lg">Click a product card for a quick overview, or use "View Details" for the full page.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                variants={index % 3 === 0 ? fadeLeft : index % 3 === 1 ? fadeUp : fadeRight}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col cursor-pointer hover:-translate-y-1"
                onClick={() => setActiveProduct(product)}
                data-testid={`product-card-${product.id}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${product.badgeColor}`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 text-slate-900 font-bold text-sm px-4 py-2 rounded-full backdrop-blur-sm">
                      Click to Preview
                    </div>
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-slate-600 mb-6 flex-1 leading-relaxed text-sm">
                    {product.desc}
                  </p>
                  <div className="flex gap-3">
                    <Button
                      className="flex-1 bg-slate-900 hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={(e) => { e.stopPropagation(); setActiveProduct(product); }}
                    >
                      Quick View
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1 border-slate-200 hover:border-primary hover:text-primary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link href={`/products/${product.id}`}>
                        Details <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t border-slate-100">
        <motion.div variants={scaleIn} initial="hidden" whileInView="show" viewport={viewportOnce}
          className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Need a customised solution?</h2>
          <p className="text-slate-600 mb-8 text-lg">Our engineering team will design and manufacture to your exact specifications.</p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-10">
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </motion.div>
      </section>

      {activeProduct && (
        <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
      )}
    </Layout>
  );
}

