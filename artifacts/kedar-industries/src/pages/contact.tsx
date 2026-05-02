import { Layout } from "@/components/layout";
import { MapPin, Phone, Mail, Building, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn, blurIn, flipUp,
  staggerContainer, staggerItem, popIn, viewportOnce
} from "@/lib/animations";
import { Link } from "wouter";

const contactItems = [
  {
    icon: Building,
    title: "Kedar Industries",
    lines: ["CEO: Sandip Patil", "Proprietary Firm"],
    color: "text-primary",
    bg: "bg-amber-50",
  },
  {
    icon: MapPin,
    title: "Address",
    lines: ["Plot No. M20, Siemens Road,", "MIDC, Ambad,", "Nashik, Maharashtra - 422010"],
    color: "text-[hsl(133,65%,29%)]",
    bg: "bg-green-50",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91 95185 14576", "+91 96575 19210"],
    isLinks: true,
    linkPrefix: "tel:+91",
    color: "text-[hsl(2,77%,45%)]",
    bg: "bg-red-50",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@kedarindustries.net", "sandip.patil@kedarindustries.net"],
    isLinks: true,
    linkPrefix: "mailto:",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Monday – Saturday", "9:00 AM – 6:30 PM IST"],
    color: "text-slate-700",
    bg: "bg-slate-100",
  },
];

const quickLinks = [
  { label: "Power Control Centres", href: "/products/power-control-centres" },
  { label: "Motor Control Centres", href: "/products/motor-control-centres" },
  { label: "Power Factor Panels", href: "/products/apfc-rtpfc-panels" },
  { label: "Passive Harmonic Filters", href: "/products/passive-harmonic-filter" },
  { label: "MV Capacitor Panels", href: "/products/mv-capacitor-panels" },
  { label: "Soldering & Brazing", href: "/products/soldering-brazing" },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully",
        description: "We will get back to you as soon as possible.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <Layout>
      <section className="bg-slate-900 text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_hsl(40,100%,55%)_0%,_transparent_70%)]" />
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl relative z-10">
          <motion.span variants={fadeDown} initial="hidden" animate="show" className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            Let's Connect
          </motion.span>
          <motion.h1 variants={blurIn} initial="hidden" animate="show" className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Contact Kedar Industries
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="text-xl text-gray-400">
            Get in touch for requirements, quotations, or technical support. Our engineering team is ready.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Contact Info */}
            <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <h2 className="text-3xl font-heading font-bold text-slate-900 mb-10">Head Office & Works</h2>

              <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={viewportOnce} className="space-y-5 mb-12">
                {contactItems.map((item, i) => (
                  <motion.div key={i} variants={staggerItem}
                    className="flex gap-4 bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className={`w-12 h-12 ${item.bg} rounded-full flex items-center justify-center shrink-0`}>
                      <item.icon className={`${item.color} w-6 h-6`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base mb-1">{item.title}</h3>
                      {item.lines.map((line, j) => (
                        item.isLinks ? (
                          <a key={j} href={`${item.linkPrefix}${line.replace(/\s/g, "")}`}
                            className="block text-slate-600 hover:text-primary transition-colors text-sm leading-relaxed">
                            {line}
                          </a>
                        ) : (
                          <p key={j} className="text-slate-600 text-sm leading-relaxed">{line}</p>
                        )
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Quick Product Links */}
              <motion.div variants={flipUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
                <h3 className="font-heading font-bold text-lg text-slate-900 mb-4">Quick Product Enquiry</h3>
                <div className="grid grid-cols-2 gap-2">
                  {quickLinks.map((link, i) => (
                    <Link key={i} href={link.href}
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors group py-1.5">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={fadeRight} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100">
                <h2 className="text-2xl font-heading font-bold text-slate-900 mb-2">Send us a Message</h2>
                <p className="text-slate-500 text-sm mb-8">We typically respond within 1 business day.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-semibold text-slate-700">Full Name *</Label>
                      <Input id="name" required placeholder="Rajesh Kumar" className="bg-slate-50 h-11" data-testid="input-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="font-semibold text-slate-700">Company</Label>
                      <Input id="company" placeholder="Your Company Ltd." className="bg-slate-50 h-11" data-testid="input-company" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-semibold text-slate-700">Email Address *</Label>
                      <Input id="email" type="email" required placeholder="rajesh@example.com" className="bg-slate-50 h-11" data-testid="input-email" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-semibold text-slate-700">Phone Number *</Label>
                      <Input id="phone" type="tel" required placeholder="+91 XXXXX XXXXX" className="bg-slate-50 h-11" data-testid="input-phone" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="product" className="font-semibold text-slate-700">Product of Interest</Label>
                    <select id="product" className="w-full h-11 rounded-md border border-input bg-slate-50 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/30" data-testid="select-product">
                      <option value="">Select a product (optional)</option>
                      <option>Power Control Centres (PCC)</option>
                      <option>Motor Control Centres (MCC)</option>
                      <option>APFC / RTPFC / HPFC Panels</option>
                      <option>Passive Harmonic Filter Panels</option>
                      <option>MV Capacitor Panels & Box Capacitors</option>
                      <option>Soldering & Brazing Services</option>
                      <option>Other / General Enquiry</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-semibold text-slate-700">Your Message *</Label>
                    <Textarea id="message" required placeholder="Please describe your requirements, load details, or any specific questions..." className="min-h-[140px] bg-slate-50" data-testid="textarea-message" />
                  </div>

                  <Button type="submit" className="w-full h-12 text-base bg-primary hover:bg-primary/90 text-primary-foreground font-bold" disabled={isSubmitting} data-testid="button-submit">
                    {isSubmitting ? "Sending..." : "Submit Enquiry"}
                  </Button>

                  <p className="text-xs text-slate-400 text-center">
                    By submitting you agree to be contacted by Kedar Industries regarding your enquiry.
                  </p>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map Embed */}
      <motion.section variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="h-[420px] w-full bg-slate-200 relative">
        <div className="absolute top-4 left-4 z-10 bg-white px-4 py-2 rounded-lg shadow-md text-sm font-semibold text-slate-900 border border-slate-200">
          Plot M20, Siemens Road, MIDC Ambad, Nashik
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14996.883909772398!2d73.7144!3d19.9576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddec4f7b6b1509%3A0x6b44a2bb34ff444c!2sAmbad%20MIDC%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Kedar Industries Location Map"
        />
      </motion.section>
    </Layout>
  );
}

