import { Layout } from "@/components/layout";
import { MapPin, Phone, Mail, User, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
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
      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-400">Get in touch for requirements, quotes, or support.</p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8">Head Office & Works</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Building className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Kedar Industries</h3>
                    <p className="text-slate-600 font-medium">CEO: Sandip Patil</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[hsl(133,65%,29%)]/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="text-[hsl(133,65%,29%)] w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Address</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Plot No. M20, Siemens Road,<br />
                      MIDC, Ambad,<br />
                      Nashik, Maharashtra - 422010
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[hsl(2,77%,45%)]/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="text-[hsl(2,77%,45%)] w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Phone</h3>
                    <div className="flex flex-col gap-1">
                      <a href="tel:+919518514576" className="text-slate-600 hover:text-primary transition-colors">+91 95185 14576</a>
                      <a href="tel:+919657519210" className="text-slate-600 hover:text-primary transition-colors">+91 96575 19210</a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Email</h3>
                    <div className="flex flex-col gap-1">
                      <a href="mailto:info@kedarindustries.net" className="text-slate-600 hover:text-primary transition-colors">info@kedarindustries.net</a>
                      <a href="mailto:sandip.patil@kedarindustries.net" className="text-slate-600 hover:text-primary transition-colors">sandip.patil@kedarindustries.net</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" required placeholder="John Doe" className="bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your Company Ltd." className="bg-slate-50" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" required placeholder="john@example.com" className="bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" required placeholder="+91 XXXXX XXXXX" className="bg-slate-50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" required placeholder="How can we help you?" className="min-h-[150px] bg-slate-50" />
                </div>

                <Button type="submit" className="w-full h-12 text-lg bg-slate-900 hover:bg-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Submit Message"}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[400px] w-full bg-slate-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14996.883909772398!2d73.7144!3d19.9576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddec4f7b6b1509%3A0x6b44a2bb34ff444c!2sAmbad%20MIDC%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Kedar Industries Location Map"
        ></iframe>
      </section>
    </Layout>
  );
}
