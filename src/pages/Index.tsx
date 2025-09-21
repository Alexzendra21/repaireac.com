import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ServicesSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold">R</span>
                </div>
                <span className="text-xl font-bold">RepaireAC</span>
              </div>
              <p className="text-primary-foreground/80 mb-4">
                Professional AC repair and service solutions with expert technicians and quality guarantee.
              </p>
               <p className="text-accent font-semibold">
                 📞 <a href="tel:+919319677750" className="underline hover:text-primary">+91-9319677750</a> | 💬 WhatsApp Available
               </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Our Services</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>AC Installation</li>
                <li>AC Service & Repair</li>
                <li>Gas Refill Service</li>
                <li>Copper Pipe Fitting</li>
                <li>Appliance Repair</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p>📍 59-EMCO Complex, Vijay Block, Laxmi Nagar, Delhi - 110092</p>
                <p>🌏 Service Areas: Delhi, Noida, Gurugram</p>
                <p>⏰ Mon-Sat: 8AM-8PM</p>
                <p>⚡ 24/7 Emergency Service</p>
                <p>✅ Licensed & Insured</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
            <p>&copy; 2024 RepaireAC. All rights reserved. Professional AC repair.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;