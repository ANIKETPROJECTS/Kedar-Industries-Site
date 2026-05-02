import { Layout } from "@/components/layout";
import { CheckCircle2, Award, Zap, Users, Factory, Target, Calendar, MapPin, TrendingUp, Shield } from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp, slideInLeft, slideInRight, rotateIn,
  staggerContainer, staggerItem, staggerFast, staggerItemLeft, popIn, viewportOnce
} from "@/lib/animations";

const milestones = [
  { year: "2019", title: "Founded", desc: "Kedar Industries established in June 2019 at Ambad MIDC, Nashik by CEO Sandip Patil." },
  { year: "2021", title: "ISO Certification", desc: "Achieved ISO 9001:2015, ISO 45001:2018, and ISO 14001:2015 certifications from QAMS." },
  { year: "2022", title: "Vishay Partnership", desc: "Became authorised system integrator for Vishay Components India. Line production commenced." },
  { year: "2023", title: "IATF & ZED Certified", desc: "Added IATF 16949:2016 (automotive quality) and MSME ZED Silver certification." },
  { year: "2024", title: "Export Order", desc: "Fulfilled 200-set export order for 690V WECS capacitors for Vishay." },
  { year: "2025-26", title: "8.04 Cr Turnover", desc: "Achieved 8.04 Cr turnover in FY 2025-26, serving 30+ marquee industrial clients." },
];

const teamValues = [
  { icon: Shield, title: "Uncompromising Quality", desc: "Every product undergoes rigorous testing on 12 calibrated instruments before dispatch.", color: "text-green-600 bg-green-50" },
  { icon: Zap, title: "Engineering Excellence", desc: "Dedicated engineers provide tailored solutions from design to commissioning.", color: "text-primary bg-amber-50" },
  { icon: Users, title: "Customer-Centric Approach", desc: "We work closely with consultants and clients to understand and meet exacting requirements.", color: "text-[hsl(2,77%,45%)] bg-red-50" },
  { icon: TrendingUp, title: "Continuous Improvement", desc: "Regularly investing in equipment, certifications, and process refinements.", color: "text-blue-600 bg-blue-50" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="/hero.png" alt="Industrial Manufacturing Background" className="w-full h-full object-cover mix-blend-luminosity" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/60 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <motion.span variants={fadeDown} initial="hidden" animate="show" className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            Est. June 2019 — Nashik, India
          </motion.span>
          <motion.h1 variants={blurIn} initial="hidden" animate="show" className="text-4xl md:text-6xl font-heading font-bold mb-6">
            About Kedar Industries
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="text-xl text-gray-300 max-w-2xl">
            A trusted name in precision engineering and electrical manufacturing, built on certified quality and client confidence.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={slideInLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">Our Story</span>
              <h2 className="text-3xl font-heading font-bold mb-6 text-slate-900 border-l-4 border-primary pl-4">From a Vision to an Industry Leader</h2>
              <p className="text-lg text-slate-600 mb-5 leading-relaxed">
                Founded in June 2019 by CEO <strong className="text-slate-900">Sandip Patil</strong>, Kedar Industries began with a singular vision: to deliver uncompromising quality in electrical manufacturing. Operating as a proprietary firm, we rapidly established ourselves as a reliable partner for major industrial players.
              </p>
              <p className="text-lg text-slate-600 mb-5 leading-relaxed">
                We specialize in a comprehensive range of electrical panels — from Smart Switchboards and Power Control Centres to Motor Control Centres, APFC/RTPFC/Hybrid panels, and precision capacitor fabrication.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Today, we serve as a proud <strong className="text-slate-900">System Integrator for Vishay Components India Pvt Ltd</strong> — one of the world's largest manufacturers of discrete semiconductors — a relationship that stands as testament to our quality standards.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: "Location", value: "Ambad MIDC, Nashik" },
                  { icon: Calendar, label: "Founded", value: "June 2019" },
                  { icon: Factory, label: "Factory Area", value: "8000 sq.ft." },
                  { icon: TrendingUp, label: "Turnover FY26", value: "₹8.04 Crore" },
                ].map((item, i) => (
                  <motion.div key={i} variants={popIn} initial="hidden" whileInView="show" viewport={viewportOnce}
                    transition={{ delay: i * 0.1 }}
                    className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <item.icon className="w-5 h-5 text-primary mb-2" />
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{item.label}</p>
                    <p className="font-bold text-slate-900">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={slideInRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="/products/pcc.png" alt="PCC Panel Manufacturing" className="w-full h-64 object-cover rounded-xl shadow-md mt-8" />
                <img src="/products/soldering-brazing.png" alt="Precision Soldering" className="w-full h-64 object-cover rounded-xl shadow-md" />
                <img src="/products/apfc.png" alt="APFC Panel" className="w-full h-48 object-cover rounded-xl shadow-md" />
                <img src="/products/mcc.png" alt="MCC Panel" className="w-full h-48 object-cover rounded-xl shadow-md mt-4" />
              </div>
              <motion.div variants={rotateIn} initial="hidden" whileInView="show" viewport={viewportOnce}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-primary z-10">
                <div className="text-center">
                  <span className="font-heading font-bold text-lg text-slate-900 leading-tight block">EST</span>
                  <span className="font-heading font-bold text-xl text-primary leading-tight block">2019</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={blurIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-slate-900 mb-3">Our Journey</h2>
            <p className="text-xl text-slate-600">Key milestones in the Kedar Industries story.</p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />

            {milestones.map((m, i) => (
              <motion.div
                key={i}
                variants={i % 2 === 0 ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className={`relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-row pl-20 md:pl-0`}
              >
                <div className="md:flex-1 md:text-right hidden md:block">
                  {i % 2 === 0 && (
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <p className="font-heading font-bold text-xl text-slate-900 mb-1">{m.title}</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  )}
                </div>

                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center z-10 shrink-0 font-bold text-xs">
                  {i + 1}
                </div>

                <div className="flex-1 md:flex-1 md:text-left">
                  <div className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
                    {m.year}
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow md:hidden">
                    <p className="font-heading font-bold text-xl text-slate-900 mb-1">{m.title}</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                  {i % 2 !== 0 && (
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow hidden md:block">
                      <p className="font-heading font-bold text-xl text-slate-900 mb-1">{m.title}</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4 text-slate-900">Our Infrastructure</h2>
            <p className="text-xl text-slate-600">State-of-the-art facilities in Ambad MIDC, Nashik.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { icon: Factory, title: "8000 sq.ft. Facility", desc: "Spacious, fully enclosed workshop in Ambad MIDC, Nashik designed for high-capacity panel manufacturing and assembly operations.", color: "text-[hsl(133,65%,29%)]", bg: "bg-green-50" },
              { icon: Zap, title: "25ft Closed Shed", desc: "High-clearance enclosed structure that accommodates the assembly of even the largest PCC and MCC panels without constraints.", color: "text-primary", bg: "bg-amber-50" },
              { icon: Users, title: "Experienced Team", desc: "A dedicated team of skilled engineers, fabricators, and quality technicians ensuring precision and reliability at every production stage.", color: "text-[hsl(2,77%,45%)]", bg: "bg-red-50" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={flipUp}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 mx-auto ${feature.bg} rounded-full flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div variants={scaleIn} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-slate-900 mb-3">Our Core Values</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">The principles that guide every decision and every product we make.</p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {teamValues.map((v, i) => (
              <motion.div key={i} variants={staggerItem} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl ${v.color.split(" ")[1]} flex items-center justify-center mb-4`}>
                  <v.icon className={`w-6 h-6 ${v.color.split(" ")[0]}`} />
                </div>
                <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_50%,_white,_transparent_60%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce} className="bg-white/10 p-10 rounded-2xl backdrop-blur-sm border border-white/20">
              <Award className="w-12 h-12 mb-6 opacity-80" />
              <h3 className="font-heading font-bold text-2xl mb-4">Our Mission</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                To deliver superior electrical manufacturing solutions that enhance the efficiency and safety of the energy sector, while maintaining the highest standards of quality and environmental responsibility.
              </p>
            </motion.div>
            <motion.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce} className="bg-white/10 p-10 rounded-2xl backdrop-blur-sm border border-white/20">
              <Target className="w-12 h-12 mb-6 opacity-80" />
              <h3 className="font-heading font-bold text-2xl mb-4">Our Vision</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                To be recognized globally as the most reliable and innovative system integrator and manufacturer of electrical panels and precision capacitor components, driven by certified quality and engineering excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

