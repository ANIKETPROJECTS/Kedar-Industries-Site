import { Layout } from "@/components/layout";
import { CheckCircle2, Award, Zap, Users, Factory, Target } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/hero.png" alt="Industrial Manufacturing Background" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">About Kedar Industries</h1>
          <p className="text-xl text-gray-300">
            A trusted name in precision engineering and electrical manufacturing since 2019.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6 text-slate-900 border-l-4 border-primary pl-4">Our Story</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded in June 2019 by our CEO, Sandip Patil, Kedar Industries began with a vision to deliver uncompromising quality in the electrical manufacturing sector. Operating as a proprietary firm, we have rapidly established ourselves as a reliable partner for major industrial players.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                We specialize in manufacturing a comprehensive range of electrical panels, box capacitors, capacitor part fabrications, and precision soldering and brazing activities. Our core focus remains dedicated to advancing the energy sector through robust, efficient solutions.
              </p>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-8">
                <h3 className="font-heading font-bold text-xl mb-4 text-slate-900 flex items-center gap-2">
                  <Target className="text-[hsl(2,77%,45%)]" /> Key Partnership
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  We are a proud system integrator for <strong>Vishay Components India Pvt Ltd</strong>, one of the world's largest manufacturers of discrete semiconductors and passive electronic components. This ongoing relationship, particularly our line production for their capacitor parts, stands as a testament to our quality standards.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="/products/pcc.png" alt="PCC Panel Manufacturing" className="w-full h-64 object-cover rounded-xl shadow-md mt-8" />
                <img src="/products/soldering-brazing.png" alt="Precision Soldering" className="w-full h-64 object-cover rounded-xl shadow-md" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-primary">
                <span className="font-heading font-bold text-2xl text-slate-900">EST<br/>2019</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4 text-slate-900">Our Infrastructure</h2>
            <p className="text-xl text-slate-600">State-of-the-art facilities designed for high-capacity precision manufacturing.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Factory, title: "8000 sq.ft. Facility", desc: "Spacious workshop located in Ambad MIDC, Nashik, ensuring smooth operations and high output.", color: "text-[hsl(133,65%,29%)]" },
              { icon: Zap, title: "25ft Closed Shed", desc: "High-clearance enclosed structure to accommodate large-scale panel manufacturing and assembly.", color: "text-primary" },
              { icon: Users, title: "Professional Team", desc: "A dedicated team of skilled engineers and technicians ensuring quality at every step.", color: "text-[hsl(2,77%,45%)]" },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center"
              >
                <div className="w-16 h-16 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white/10 p-10 rounded-2xl backdrop-blur-sm border border-white/20">
              <Award className="w-12 h-12 mb-6 opacity-80" />
              <h3 className="font-heading font-bold text-2xl mb-4">Our Mission</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                To deliver superior electrical manufacturing solutions that enhance the efficiency and safety of the energy sector, while maintaining the highest standards of quality and environmental responsibility.
              </p>
            </div>
            <div className="bg-white/10 p-10 rounded-2xl backdrop-blur-sm border border-white/20">
              <Target className="w-12 h-12 mb-6 opacity-80" />
              <h3 className="font-heading font-bold text-2xl mb-4">Our Vision</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                To be recognized globally as the most reliable and innovative system integrator and manufacturer of electrical panels and precision components.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
