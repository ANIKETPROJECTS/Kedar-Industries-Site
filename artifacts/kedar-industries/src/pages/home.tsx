import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ShieldCheck, Factory, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/hero.png" alt="Industrial Manufacturing" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="bg-primary/20 text-primary px-3 py-1 text-sm font-bold uppercase tracking-wider rounded-full border border-primary/30">
                  ISO 9001:2015 Certified
                </span>
                <span className="bg-[hsl(133,65%,29%)]/20 text-green-400 px-3 py-1 text-sm font-bold uppercase tracking-wider rounded-full border border-green-500/30">
                  ZED Silver
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
                Precision Engineering for the <span className="text-primary">Energy Sector</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                Manufacturers of Electrical Panel, Box Capacitor, Capacitor Part Fabrication and Soldering / Brazing Activity.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8">
                  <Link href="/products">Explore Products</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20 text-white text-lg px-8">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "ISO Certified", desc: "9001:2015, 45001:2018, 14001:2015 & IATF 16949:2016", color: "text-[hsl(133,65%,29%)]", bg: "bg-green-50" },
              { icon: CheckCircle2, title: "ZED Certified", desc: "MSME Sustainable Certification (Silver)", color: "text-primary", bg: "bg-amber-50" },
              { icon: Factory, title: "8000 sq.ft. Factory", desc: "State-of-the-art facility in Ambad MIDC, Nashik", color: "text-[hsl(2,77%,45%)]", bg: "bg-red-50" },
              { icon: TrendingUp, title: "8.04 Cr Turnover", desc: "Proven scale and financial stability", color: "text-blue-600", bg: "bg-blue-50" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-14 h-14 ${stat.bg} rounded-xl flex items-center justify-center mb-6`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{stat.title}</h3>
                <p className="text-gray-600 leading-relaxed">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold mb-6 text-slate-900">System Integrator & Trusted Manufacturing Partner</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded in June 2019, Kedar Industries has rapidly grown to become a leading manufacturer of electrical panels and capacitor components in Nashik, Maharashtra.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We are a proud system integrator for <strong>Vishay Components India Pvt Ltd</strong>, one of the world's largest manufacturers of discrete semiconductors and passive electronic components.
              </p>
              <ul className="space-y-4 mb-10">
                {["Proprietary firm with dedicated engineering team", "Specialized in energy sector solutions", "Robust quality control processes"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="text-lg px-8 border-slate-300">
                <Link href="/about">Read Our Full Story <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img src="/hero.png" alt="Kedar Industries Facility" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-[hsl(133,65%,29%)]/10 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4 text-slate-900">Our Products & Services</h2>
            <p className="text-xl text-slate-600">Engineered for reliability, safety, and efficiency.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Power Control Centres", image: "/products/pcc.png", href: "/products/power-control-centres" },
              { title: "Motor Control Centres", image: "/products/mcc.png", href: "/products/motor-control-centres" },
              { title: "Power Factor Panels", image: "/products/apfc.png", href: "/products/apfc-rtpfc-panels" },
              { title: "Passive Harmonic Filters", image: "/products/phf.png", href: "/products/passive-harmonic-filter" },
              { title: "MV Capacitor Panels", image: "/products/mv-capacitor.png", href: "/products/mv-capacitor-panels" },
              { title: "Soldering & Brazing", image: "/products/soldering-brazing.png", href: "/products/soldering-brazing" },
            ].map((cat, i) => (
              <Link key={i} href={cat.href} className="group block">
                <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-primary/30">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                    <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex items-center justify-between">
                    <h3 className="font-heading font-bold text-xl text-slate-900 group-hover:text-primary transition-colors">{cat.title}</h3>
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white text-lg px-10">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to discuss your project requirements?</h2>
          <p className="text-xl md:text-2xl mb-10 text-primary-foreground/80">
            Our engineering team is ready to provide customized electrical solutions for your facility.
          </p>
          <Button asChild size="lg" className="bg-slate-900 text-white hover:bg-slate-800 text-lg px-10 py-6 h-auto">
            <Link href="/contact">Get in Touch Today</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
