import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "power-control-centres",
    title: "Power Control Centres (PCC)",
    desc: "Robust panels designed to distribute power from a main source to various loads. Capable of handling high amperage up to 7400A.",
    image: "/products/pcc.png"
  },
  {
    id: "motor-control-centres",
    title: "Motor Control Centres (MCC)",
    desc: "Comprehensive panels to control multiple electric motors, featuring individual starters, protection relays, and advanced metering.",
    image: "/products/mcc.png"
  },
  {
    id: "apfc-rtpfc-panels",
    title: "Power Factor Panels (APFC, RTPFC, HPFC)",
    desc: "Intelligent systems to automatically or in real-time improve power factor, reducing energy losses and penalties.",
    image: "/products/apfc.png"
  },
  {
    id: "passive-harmonic-filter",
    title: "Passive Harmonic Filter Panels",
    desc: "Tuned LC circuits designed to reduce harmonic distortion in electrical systems, extending equipment life.",
    image: "/products/phf.png"
  },
  {
    id: "mv-capacitor-panels",
    title: "MV Capacitor Panels & Box Capacitors",
    desc: "Medium Voltage Capacitor Panels up to 11kV and precision Aluminium Box Type Capacitors.",
    image: "/products/mv-capacitor.png"
  },
  {
    id: "soldering-brazing",
    title: "Soldering & Brazing Services",
    desc: "Precision copper-to-brass soldering and induction brazing services, including line production for Vishay.",
    image: "/products/soldering-brazing.png"
  }
];

export default function ProductsOverview() {
  return (
    <Layout>
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src="/hero.png" alt="Industrial Panels" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our Products & Services</h1>
          <p className="text-xl text-gray-300">
            Engineered electrical solutions for precision, safety, and industrial reliability.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-2xl text-slate-900 mb-4 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-slate-600 mb-8 flex-1 leading-relaxed">
                    {product.desc}
                  </p>
                  <Button asChild className="w-full bg-slate-900 hover:bg-primary hover:text-primary-foreground group-hover:bg-primary transition-colors">
                    <Link href={`/products/${product.id}`}>
                      View Details <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
