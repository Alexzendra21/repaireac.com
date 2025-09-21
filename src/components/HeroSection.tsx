import { Button } from "@/components/ui/button";
import { Phone, Wrench, Shield } from "lucide-react";
import heroImage from "@/assets/hero-ac-service.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-primary-foreground">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="w-6 h-6 text-accent" />
            <span className="text-accent font-semibold">Professional & Reliable</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Expert AC Repair & 
            <span className="text-accent"> Service</span>
          </h1>
          
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Professional AC installation, repair, and maintenance services. 
            Fast, reliable, and affordable solutions for your cooling needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:+919319677750">
              <Button size="lg" variant="secondary" className="btn-professional text-lg px-8 py-6">
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +91-9319677750
              </Button>
            </a>
            <Button size="lg" variant="outline" className="btn-professional text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary">
              <Wrench className="w-5 h-5 mr-2" />
              View Services
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">5+</div>
              <div className="text-sm text-primary-foreground/80">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-primary-foreground/80">Emergency Service</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <div className="text-sm text-primary-foreground/80">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;