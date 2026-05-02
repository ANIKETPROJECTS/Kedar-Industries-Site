import { Layout } from "@/components/layout";
import { Building2, Landmark, Trophy, Users } from "lucide-react";

export default function Clients() {
  return (
    <Layout>
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our Valued Clients</h1>
          <p className="text-xl text-gray-300">
            Trusted by industry leaders to deliver precision, quality, and scale.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Tier 1 Clients */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-10 border-b border-slate-200 pb-4">
              <Trophy className="text-primary w-8 h-8" />
              <h2 className="text-3xl font-heading font-bold text-slate-900">Major Corporate Partners</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: "Vishay Components India Pvt Ltd", loc: "Pune", desc: "System integrator partner, ongoing line production and export orders." },
                { name: "Mahindra & Mahindra", loc: "Chakan & Nashik", desc: "Multiple large orders including 4000A infeed, 800A, and 400A units." },
                { name: "Endurance Technologies", loc: "Chhattrapati Sambhajinagar", desc: "1200 KVAR RTPFC panels." },
                { name: "Bedmutha Industries", loc: "Dhule", desc: "7400A PCC Panel, multiple PDB panels." }
              ].map((client, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary/50 transition-colors">
                  <h3 className="font-heading font-bold text-2xl text-slate-900 mb-1">{client.name}</h3>
                  <p className="text-sm text-[hsl(2,77%,45%)] font-semibold mb-4">{client.loc}</p>
                  <p className="text-slate-600">{client.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Industrial Clients */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-10 border-b border-slate-200 pb-4">
              <Factory className="text-[hsl(2,77%,45%)] w-8 h-8" />
              <h2 className="text-3xl font-heading font-bold text-slate-900">Industrial Clients</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                "KOSO India Pvt Ltd (Nashik)", "Kimplas Piping Systems (Nashik)", 
                "Bunts Tools Pvt Ltd (Nashik)", "Krishna Pens Pvt Ltd (Nashik)", 
                "Supreme Industries (Nashik)", "Raghavendra Engineering Works (Nashik)", 
                "Surya Electro Multi Services (Dhule)", "Patco Precision Components (Nashik)", 
                "Abhijeet Techno-Plast India (Nashik)", "Innova Rubbers (Nashik)", 
                "Chanduka Hitech Steel (Jamshedpur)", "TDK India Pvt Ltd (Nashik)", 
                "Shubhada Polymers Products (Nashik)", "Rohini Industries (Nashik)", 
                "Rafle Engineering (Nashik)", "Dalmia Polypro Industries (Nashik)", 
                "Renuka Industries (Nashik)", "Indo Rama Synthetics (India) Ltd."
              ].map((client, i) => (
                <div key={i} className="bg-white p-4 rounded-lg border border-slate-200 text-slate-700 text-sm font-semibold text-center hover:bg-slate-50 transition-colors flex items-center justify-center min-h-[80px]">
                  {client}
                </div>
              ))}
            </div>
          </div>

          {/* Residential & Consultants */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
                <Landmark className="text-[hsl(133,65%,29%)] w-8 h-8" />
                <h2 className="text-2xl font-heading font-bold text-slate-900">Residential & Commercial</h2>
              </div>
              <ul className="space-y-4">
                <li className="bg-white p-4 rounded-lg border border-slate-200">
                  <span className="font-bold text-slate-900 block">Shah Residence</span>
                  <span className="text-sm text-slate-500">Napean Sea Road, Mumbai</span>
                </li>
                <li className="bg-white p-4 rounded-lg border border-slate-200">
                  <span className="font-bold text-slate-900 block">Bafna Bungalow</span>
                  <span className="text-sm text-slate-500">Wagholi, Pune (Multiple Panels)</span>
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
                <Users className="text-slate-700 w-8 h-8" />
                <h2 className="text-2xl font-heading font-bold text-slate-900">Consultants Worked With</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  "Dr. B.E. Kushare & Associates", 
                  "ERA Design Consultancy", 
                  "Beratung Consultants Pvt Ltd", 
                  "Nashwin Electric Pvt Ltd", 
                  "Vishay Components India Pvt Ltd"
                ].map((consultant, i) => (
                  <span key={i} className="inline-block bg-slate-200 text-slate-800 px-4 py-2 rounded-full text-sm font-medium">
                    {consultant}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
}

// Temporary icon fallback since Factory wasn't imported at top
function Factory(props: any) {
  return <Building2 {...props} />
}
