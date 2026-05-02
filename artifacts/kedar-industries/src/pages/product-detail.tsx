import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const productsData: Record<string, any> = {
  "power-control-centres": {
    title: "Power Control Centres (PCC)",
    image: "/products/pcc.png",
    overview: "PCC panels are the core of an electrical distribution system, used to distribute power from a main source to various loads in industrial settings. Kedar Industries designs, manufactures, and tests complete, robust PCC panels tailored to high-demand environments.",
    features: [
      "High amperage handling (up to 7400A)",
      "Robust sheet steel construction",
      "Premium quality breakers and contactors",
      "High-conductivity copper/aluminium busbar systems",
      "Advanced metering and protection relays",
      "Custom compartmentalized design"
    ],
    applications: "Large industrial plants, steel mills, polymer factories, and commercial complexes.",
    clientRef: "Bedmutha Industries (7400A PCC Panel)",
    color: "text-primary"
  },
  "motor-control-centres": {
    title: "Motor Control Centres (MCC)",
    image: "/products/mcc.png",
    overview: "MCC panels are designed to control multiple electric motors from a central location in industrial environments. They offer centralized monitoring and control, significantly improving operational safety and maintenance.",
    features: [
      "Individual motor starter compartments",
      "Thermal and magnetic protection relays",
      "Integrated metering for each module",
      "Draw-out and fixed type designs available",
      "Seamless integration with PCC systems",
      "High short-circuit withstand capacity"
    ],
    applications: "Manufacturing plants, process industries, water treatment facilities, and conveyor systems.",
    clientRef: "Multiple industrial clients in MIDC Ambad",
    color: "text-[hsl(2,77%,45%)]"
  },
  "apfc-rtpfc-panels": {
    title: "Power Factor Panels (APFC, RTPFC, HPFC)",
    image: "/products/apfc.png",
    overview: "We manufacture a comprehensive range of Power Factor Correction panels to improve energy efficiency and eliminate utility penalties. We serve as a trusted system integrator for Vishay components in this category.",
    features: [
      "APFC (Automatic): Automatically switches capacitor banks based on load.",
      "RTPFC (Real Time): Ultra-fast real-time monitoring and thyristor switched correction.",
      "HPFC (Hybrid): Combines traditional capacitor banks with active harmonic filters.",
      "Intelligent micro-processor based controllers",
      "Heavy-duty Vishay capacitors"
    ],
    applications: "Any industrial or commercial facility facing low power factor penalties or highly fluctuating loads.",
    clientRef: "Endurance Technologies (1200 KVAR RTPFC), Chanduka Hitech Steel (2225 KVAR Hybrid Panel)",
    color: "text-[hsl(133,65%,29%)]"
  },
  "passive-harmonic-filter": {
    title: "Passive Harmonic Filter Panels (PHF)",
    image: "/products/phf.png",
    overview: "Passive Harmonic Filters mitigate harmonic distortion in electrical systems using tuned LC circuits without the need for active electronic switching components. They are essential for protecting sensitive equipment from power quality issues.",
    features: [
      "Tuned LC circuits tailored to specific harmonic orders (e.g., 5th, 7th, 11th)",
      "Reduces overall energy losses",
      "Extends the life of transformers and motors",
      "Prevents nuisance tripping of breakers",
      "System integrator for Vishay PHF products"
    ],
    applications: "Facilities with heavy non-linear loads like VFDs, welding equipment, and arc furnaces.",
    clientRef: "Sudarshan Chemical Industries (125 KVAR Plus SVG)",
    color: "text-primary"
  },
  "mv-capacitor-panels": {
    title: "MV Capacitor Panels & Box Capacitors",
    image: "/products/mv-capacitor.png",
    overview: "We specialize in Medium Voltage Capacitor Panels (up to 11kV) and the precision fabrication of Aluminium Box Type Capacitors. Our manufacturing includes complete assembly, wiring, and testing to stringent standards.",
    features: [
      "Medium Voltage support up to 11kV",
      "Aluminium Box Type Capacitor fabrication",
      "Precision capacitor component assembly",
      "MV and LV capacitor part fabrications",
      "Export quality manufacturing capabilities"
    ],
    applications: "High voltage distribution networks, wind energy conversion systems (WECS), and heavy industries.",
    clientRef: "Vishay (690V WECS Capacitors — 200 sets export order)",
    color: "text-slate-800"
  },
  "soldering-brazing": {
    title: "Soldering & Brazing Services",
    image: "/products/soldering-brazing.png",
    overview: "Beyond panel manufacturing, Kedar Industries provides high-precision Copper to Brass Soldering and Induction/Silver Brazing services. We run dedicated line production for major electronic component manufacturers.",
    features: [
      "Precision Copper to Brass Soldering",
      "Copper to Brass Induction and Silver Brazing",
      "Dedicated line production capabilities",
      "Strict quality-controlled thermal processes",
      "Fabrication for internal capacitor components"
    ],
    applications: "Capacitor manufacturing, electrical component assembly, and custom electrical fabrications.",
    clientRef: "Vishay Components India (Ongoing line production since FY 2022-23)",
    color: "text-[hsl(2,77%,45%)]"
  }
};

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

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
           <img src={product.image} alt={product.title} className="w-full h-full object-cover mix-blend-overlay blur-sm" />
         </div>
         <div className="container mx-auto px-4 md:px-6 relative z-10">
           <Link href="/products" className="inline-flex items-center text-slate-400 hover:text-primary transition-colors mb-8 font-medium">
             <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
           </Link>
           <h1 className="text-4xl md:text-5xl font-heading font-bold max-w-4xl">{product.title}</h1>
         </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Image Side */}
            <div>
              <div className="rounded-2xl overflow-hidden border-2 border-slate-100 shadow-xl sticky top-32">
                <img src={product.image} alt={product.title} className="w-full h-auto aspect-[4/3] object-cover" />
                <div className="bg-slate-50 p-6 border-t border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Zap className={product.color} /> Reference Project
                  </h4>
                  <p className="text-slate-700">{product.clientRef}</p>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div>
              <div className="mb-12">
                <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 border-b-2 border-primary/30 pb-2 inline-block">Overview</h2>
                <p className="text-lg text-slate-700 leading-relaxed">
                  {product.overview}
                </p>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 border-b-2 border-primary/30 pb-2 inline-block">Key Features</h2>
                <ul className="space-y-4">
                  {product.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-6 h-6 shrink-0 mt-0.5 ${product.color}`} />
                      <span className="text-lg text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-8 rounded-xl border border-slate-100">
                <h2 className="text-xl font-heading font-bold text-slate-900 mb-4">Applications</h2>
                <p className="text-slate-700">{product.applications}</p>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-100">
                <h3 className="text-xl font-bold mb-4 text-slate-900">Interested in this product?</h3>
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 w-full sm:w-auto">
                  <Link href="/contact">Request a Quote</Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
