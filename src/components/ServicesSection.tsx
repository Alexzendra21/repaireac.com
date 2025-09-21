import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Snowflake, 
  Settings, 
  Wrench, 
  Gauge, 
  RefreshCw, 
  Zap,
  Phone,
  ArrowRight
} from "lucide-react";
import acInstallation from "@/assets/ac-installation.jpg";
import acRepair from "@/assets/ac-repair.jpg";
import copperPipes from "@/assets/copper-pipes.jpg";
import gasRefill from "@/assets/gas-refill.jpg";
import applianceRepair from "@/assets/appliance-repair.jpg";
import lpgPipeFitting from "@/assets/lpg-pipe-fitting.jpg";

const services = [
  {
    id: 1,
    title: "AC Installation",
    description: "Professional installation of all AC types with warranty and quality assurance.",
    icon: Snowflake,
    image: acInstallation,
    features: ["Split & Window AC", "Central AC Systems", "Ductless Systems", "Energy Efficient Setup"]
  },
  {
    id: 2,
    title: "AC Service & Repair",
    description: "Complete diagnosis, repair and maintenance services for optimal cooling performance.",
    icon: Settings,
    image: acRepair,
    features: ["Complete Diagnosis", "Component Repair", "Performance Optimization", "Preventive Maintenance"]
  },
  {
    id: 3,
    title: "Copper Pipe Wall Fitting",
    description: "Expert copper pipe installation and wall mounting with precision and safety.",
    icon: Zap,
    image: copperPipes,
    features: ["Wall Mounting", "Pipe Insulation", "Leak-proof Connections", "Safety Compliance"]
  },
  {
    id: 4,
    title: "Gas Refill Service",
    description: "Professional refrigerant gas refill and pressure testing for efficient cooling.",
    icon: Gauge,
    image: gasRefill,
    features: ["R410A & R22 Gas", "Pressure Testing", "Leak Detection", "System Optimization"]
  },
  {
    id: 5,
    title: "Fridge & Washing Machine",
    description: "Complete repair and maintenance services for home appliances.",
    icon: RefreshCw,
    image: applianceRepair,
    features: ["Refrigerator Repair", "Washing Machine Fix", "Compressor Service", "Quick Diagnosis"]
  },
  {
    id: 6,
    title: "LPG Gas Copper Pipe Fitting",
    description: "Safe and certified LPG gas line installation with copper piping.",
    icon: Wrench,
    image: lpgPipeFitting,
    features: ["ISI Mark Compliance", "Safety Testing", "Certified Installation", "Gas Leak Testing"]
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Professional Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AC and appliance repair services with expert technicians and quality guarantee
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="service-card group">
                <div className="relative overflow-hidden rounded-t-xl mb-4">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-muted-foreground">
                        <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <a href="tel:+919319677750" className="w-full block">
                    <Button variant="outline" className="w-full btn-professional group-hover:bg-primary group-hover:text-primary-foreground">
                      <Phone className="w-4 h-4 mr-2" />
                      Get Service
                    </Button>
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <a href="tel:+919319677750">
            <Button size="lg" className="btn-professional">
              <Phone className="w-5 h-5 mr-2" />
              Call for Immediate Service: +91-9319677750
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;