import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ShieldCheck, Factory, TrendingUp, Star, Award, Zap, Globe } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp, rotateIn,
  staggerContainer, staggerItem, staggerFast, staggerItemLeft, popIn, viewportOnce
} from "@/lib/animations";

function CountUp({ target, suffix = "", duration = 2 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const products = [
  { title: "Power Control Centres", image: "/products/pcc.png", href: "/products/power-control-centres", desc: "Up to 7400A high-capacity panels for heavy industry." },
  { title: "Motor Control Centres", image: "/products/mcc.png", href: "/products/motor-control-centres", desc: "Centralized motor control with full protection relays." },
  { title: "Power Factor Panels", image: "/products/apfc.png", href: "/products/apfc-rtpfc-panels", desc: "APFC, RTPFC & HPFC systems for energy efficiency." },
  { title: "Passive Harmonic Filters", image: "/products/phf.png", href: "/products/passive-harmonic-filter", desc: "Eliminate harmonics and protect sensitive equipment." },
  { title: "MV Capacitor Panels", image: "/products/mv-capacitor.png", href: "/products/mv-capacitor-panels", desc: "Medium voltage panels up to 11kV & box capacitors." },
  { title: "Soldering & Brazing", image: "/products/soldering-brazing.png", href: "/products/soldering-brazing", desc: "Copper-to-brass line production for Vishay components." },
];

const clients = [
  "Vishay Components India", "Mahindra & Mahindra", "Endurance Technologies",
  "Bedmutha Industries", "TDK India", "Koso India", "Supreme Industries",
  "Dalmia Polypro Industries", "Indo Rama Synthetics",
];

const whyUs = [
  { icon: ShieldCheck, title: "4 ISO Certifications", desc: "ISO 9001:2015, 45001:2018, 14001:2015 & IATF 16949:2016 — all active.", color: "text-green-600", bg: "bg-green-50" },
  { icon: Award, title: "ZED Silver Certified", desc: "MSME's prestigious sustainable development certification.", color: "text-primary", bg: "bg-amber-50" },
  { icon: Globe, title: "Export Capability", desc: "Delivered 200-set export orders for 690V WECS capacitors to Vishay.", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Zap, title: "System Integrator", desc: "Authorised integrator for Vishay — one of the world's largest passive component makers.", color: "text-[hsl(2,77%,45%)]", bg: "bg-red-50" },
  { icon: Factory, title: "8000 sq.ft. Factory", desc: "Fully equipped Ambad MIDC workshop with 25ft closed shed.", color: "text-slate-700", bg: "bg-slate-100" },
  { icon: Star, title: "30+ Clients", desc: "Serving marquee names like Mahindra, Endurance, TDK, and Bedmutha.", color: "text-purple-600", bg: "bg-purple-50" },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white py-36 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src="/hero.png" alt="Industrial Manufacturing" className="w-full h-full object-cover opacity-25 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-900/30 to-transparent" />
        </div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-64 h-64 bg-[hsl(133,65%,29%)]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeDown} className="flex items-center gap-2 mb-6">
                <span className="bg-primary/20 text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full border border-primary/30">
                  ISO 9001:2015 Certified
                </span>
                <span className="bg-green-500/20 text-green-400 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full border border-green-500/30">
                  ZED Silver
                </span>
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full border border-blue-400/30">
                  Export Ready
                </span>
              </motion.div>

              <motion.h1 variants={blurIn} className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
                Precision Engineering<br />
                for the <span className="text-primary">Energy Sector</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-xl md:text-2xl text-gray-300 mb-4 leading-relaxed max-w-2xl">
                Manufacturers of Electrical Panel, Box Capacitor, Capacitor Part Fabrication and Soldering / Brazing Activity.
              </motion.p>

              <motion.p variants={fadeUp} className="text-base text-gray-400 mb-10 max-w-xl">
                Based in Ambad MIDC, Nashik — trusted by Mahindra, Vishay, Endurance Technologies and 30+ industry leaders since 2019.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14 font-bold shadow-lg shadow-primary/30">
                  <Link href="/products">Explore Products <ArrowRight className="ml-2 w-5 h-5" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white text-lg px-8 h-14 backdrop-blur-sm">
                  <Link href="/contact">Get a Quote</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Animated Stats Counter */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: 8, suffix: ".04 Cr", label: "Turnover FY 25-26", color: "text-primary" },
              { value: 30, suffix: "+", label: "Corporate Clients", color: "text-[hsl(2,77%,45%)]" },
              { value: 8000, suffix: " sq.ft.", label: "Factory Area", color: "text-[hsl(133,65%,29%)]" },
              { value: 4, suffix: "", label: "ISO Certifications", color: "text-blue-600" },
            ].map((stat, i) => (
              <motion.div key={i} variants={flipUp} className="text-center">
                <div className={`text-4xl md:text-5xl font-heading font-bold mb-2 ${stat.color}`}>
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-slate-900 mb-3">Why Choose Kedar Industries?</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Certified, experienced, and equipped to handle the most demanding industrial projects.</p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                variants={i % 3 === 0 ? fadeLeft : i % 3 === 1 ? fadeUp : fadeRight}
                className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Overview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">Est. June 2019 | Nashik, India</span>
              <h2 className="text-4xl font-heading font-bold mb-6 text-slate-900">System Integrator & Trusted Manufacturing Partner</h2>
              <p className="text-lg text-slate-600 mb-5 leading-relaxed">
                Founded by CEO Sandip Patil, Kedar Industries has rapidly grown to become a leading manufacturer of electrical panels and capacitor components in MIDC Ambad, Nashik.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We are a proud system integrator for <strong className="text-slate-900">Vishay Components India Pvt Ltd</strong> — one of the world's largest manufacturers of discrete semiconductors — with ongoing line production and export orders delivered.
              </p>
              <motion.ul variants={staggerFast} initial="hidden" whileInView="show" viewport={viewportOnce} className="space-y-3 mb-10">
                {[
                  "Proprietary firm with a dedicated engineering team",
                  "Specialised in energy sector solutions since 2019",
                  "Robust quality control backed by 12 calibrated testing instruments",
                  "MSME registered with Udyam Certificate: UDYAM-MH-23-0025607",
                ].map((item, i) => (
                  <motion.li key={i} variants={staggerItemLeft} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <Button asChild variant="outline" className="text-lg px-8 border-slate-300 hover:border-primary hover:text-primary">
                <Link href="/about">Read Our Full Story <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img src="/hero.png" alt="Kedar Industries Facility" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-heading font-bold text-2xl">8000 sq.ft. Facility</p>
                  <p className="text-gray-300 text-sm">Plot M20, Siemens Road, MIDC, Ambad, Nashik</p>
                </div>
              </div>
              <motion.div variants={rotateIn} initial="hidden" whileInView="show" viewport={viewportOnce}
                className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl z-20">
                <p className="font-heading font-bold text-3xl">2019</p>
                <p className="text-primary-foreground/80 text-sm font-medium">Year Founded</p>
              </motion.div>
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">Full Product Range</span>
            <h2 className="text-4xl font-heading font-bold mb-4">Our Products & Services</h2>
            <p className="text-xl text-gray-400">Engineered for reliability, safety, and efficiency across the energy sector.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((cat, i) => (
              <motion.div key={i} variants={i % 2 === 0 ? scaleIn : fadeUp}>
                <Link href={cat.href} className="group block h-full">
                  <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 h-full flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden bg-slate-700 relative">
                      <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                    </div>
                    <div className="p-6 flex items-start justify-between flex-1">
                      <div className="flex-1">
                        <h3 className="font-heading font-bold text-xl text-white group-hover:text-primary transition-colors mb-1">{cat.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{cat.desc}</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0 ml-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-12 text-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-10 font-bold">
              <Link href="/products">View All Products</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Client Marquee Strip */}
      <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.p variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce}
            className="text-center text-sm font-bold uppercase tracking-widest text-slate-400 mb-10">
            Trusted by Industry Leaders
          </motion.p>
          <div className="relative overflow-hidden">
            <div className="flex gap-8 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
              {[...clients, ...clients].map((client, i) => (
                <div key={i} className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 rounded-full border border-slate-200 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-semibold text-slate-700 text-sm">{client}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vishay Partnership Highlight */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-10 md:p-14">
                <span className="inline-block bg-primary/10 text-primary font-bold uppercase tracking-widest text-xs px-3 py-1 rounded-full mb-6">Key Partnership</span>
                <h2 className="text-3xl font-heading font-bold text-slate-900 mb-5">Authorised System Integrator for Vishay Components India</h2>
                <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                  Vishay Intertechnology is one of the world's largest manufacturers of discrete semiconductors and passive electronic components. Kedar Industries is an authorised system integrator for their APFC, RTPFC, Passive Harmonic Filters, and other power quality products.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Ongoing line production for Vishay capacitor parts since FY 2022-23",
                    "690V WECS Capacitors — 200 sets export order fulfilled",
                    "Direct technical collaboration on power quality solutions",
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-[hsl(133,65%,29%)] w-5 h-5 shrink-0 mt-0.5" />
                      <span className="text-slate-700">{pt}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="bg-slate-900 hover:bg-primary text-white">
                  <Link href="/about">Learn More About Us <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
              <div className="relative bg-slate-900 min-h-[300px] overflow-hidden">
                <img src="/products/apfc.png" alt="Power Factor Panels" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 to-primary/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="font-heading font-bold text-5xl mb-2">Vishay</p>
                    <p className="text-gray-300 text-lg">Global Partnership</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,_white,_transparent_60%)]" />
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <motion.div
          variants={blurIn}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to discuss your project requirements?</h2>
          <p className="text-xl md:text-2xl mb-10 text-primary-foreground/80">
            Our engineering team is ready to provide customized electrical solutions for your facility.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-slate-900 text-white hover:bg-slate-800 text-lg px-10 py-6 h-auto font-bold">
              <Link href="/contact">Get in Touch Today</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 text-white bg-white/10 hover:bg-white/20 text-lg px-10 py-6 h-auto">
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
