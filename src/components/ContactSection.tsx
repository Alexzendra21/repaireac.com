import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Clock, MapPin, Mail, Shield, Star, Users } from "lucide-react";

const ContactSection = () => {
  return (
    <>
      {/* Trust Indicators */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Licensed & Insured</h3>
              <p className="text-primary-foreground/80">
                Certified technicians with full insurance coverage for your peace of mind.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-4">
                <Star className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">5-Star Rated</h3>
              <p className="text-primary-foreground/80">
                Consistently rated excellent by customers for quality service and reliability.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">500+ Happy Customers</h3>
              <p className="text-primary-foreground/80">
                Trusted by hundreds of satisfied customers across the region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Get Professional Service Today
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Contact us for immediate assistance or schedule a service appointment
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Phone & WhatsApp</h4>
                      <p className="text-muted-foreground">+91-9319677750</p>
                      <p className="text-sm text-muted-foreground">Available 24/7 for emergency services</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Service Hours</h4>
                      <p className="text-muted-foreground">Monday - Saturday: 8:00 AM - 8:00 PM</p>
                      <p className="text-muted-foreground">Sunday: 10:00 AM - 6:00 PM</p>
                      <p className="text-sm text-accent font-medium">Emergency services available 24/7</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Service Area</h4>
                      <p className="text-muted-foreground">Delhi, Noida, Gurugram</p>
                      <p className="text-sm text-muted-foreground">Fast response time within service area</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">59-EMCO Complex, Vijay Block</p>
                      <p className="text-muted-foreground">Laxmi Nagar, Delhi - 110092</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Emergency Contact Card */}
              <Card className="bg-accent text-accent-foreground">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Emergency Service
                  </CardTitle>
                  <CardDescription className="text-accent-foreground/80">
                    Need immediate assistance?
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" size="lg" className="w-full">
                    Call Now: +91-9319677750
                  </Button>
                </CardContent>
              </Card>
            </div>
            
            {/* Contact Form */}
            <Card className="service-card">
              <CardHeader>
                <CardTitle>Request Service</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 2 hours
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form action="https://formspree.io/f/mgvnwaaa" method="POST" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
                      <Input name="name" placeholder="Your full name" required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Phone</label>
                      <Input name="phone" placeholder="Your phone number" required />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                    <Input name="email" type="email" placeholder="Your email address" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Service Needed</label>
                    <Input name="service" placeholder="e.g., AC Installation, Repair, Gas Refill" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
                    <Textarea name="message" placeholder="Describe your issue or service requirements..." rows={4} required />
                  </div>
                  <Button className="w-full btn-professional" size="lg" type="submit">
                    <Mail className="w-5 h-5 mr-2" />
                    Request Service Call
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    We'll contact you within 2 hours to schedule your service
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;