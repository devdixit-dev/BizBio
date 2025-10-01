import { Instagram, MessageCircle, MapPin, Facebook, Twitter, Linkedin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import companyLogo from "@/assets/company-logo-main.png";
import locationImage from "@/assets/location-image.webp";
import invitation from "@/assets/invt-card.jpeg";

const Index = () => {
  // Replace these with actual company data
  const companyData = {
    name: "I Tag Financials",
    tagline: "Innovation • Excellence • Growth",
    description: "Your trusted partner in financial growth.",
    location: "26, Haribhakti Society, 5, Samarpan Society, Race Course Rd, Vadodara",
    mapUrl: "https://maps.app.goo.gl/JqEWbf7eYErdtM828",
    instagram: "https://www.instagram.com/itagfinancials/",
    whatsapp: "https://wa.me/917575024455",
    playStore: "https://play.google.com/store/apps/details?id=com.itagfin",
    facebook: "https://www.facebook.com/itagfinancialsuser/",
    twitter: "https://x.com/itagfinancials",
    linkedin: "https://linkedin.com",
    email: "advisory@itagfin.com",
    phone: "+91 75750 24455",
  };

  return (
    <div className="min-h-screen bg-gradient-background">
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
        {/* Logo & Company Info */}
        <div className="text-center space-y-2 animate-fade-in">
          <div className="flex justify-center mb-6">
            <img
              src={companyLogo}
              alt={`${companyData.name} logo`}
              className="w-32 h-32 object-contain  drop-shadow-lg"
            />
          </div>
          <h1 className="text-4xl md:text-5xl p-2 font-bold bg-gradient-primary bg-clip-text text-transparent">
            {companyData.name}
          </h1>
          <p className="bg-gradient-primary bg-clip-text text-transparent font-bold max-w-lg mx-auto leading-relaxed">
            {companyData.description}
          </p>
        </div>

        {/* Location */}
        <div className="bg-card rounded-lg shadow-card overflow-hidden animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="relative h-50 overflow-hidden">
            <img
              src={locationImage}
              alt="Company location"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0  from-card to-transparent" />
          </div>
          <div className="p-6 space-y-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              I Tag Financials
            </h2>
            <p className="text-foreground/80">{companyData.location}</p>
            <a
              href={companyData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="w-full mt-2 hover:bg-blue-500">
                View on Google Maps
              </Button>
            </a>
          </div>
        </div>

        {/* Social Media Icons Grid */}
        <div className="bg-card rounded-lg shadow-card p-6 space-y-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-xl font-semibold text-center mb-4">Connect With Us</h2>
          <div className="grid grid-cols-3 gap-4">
            <a
              href={companyData.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-all hover:-translate-y-1 group"
            >
              <Facebook className="w-8 h-8 text-[#1877F2] group-hover:scale-110 transition-transform" />
              <span className="text-xs text-muted-foreground">Facebook</span>
            </a>
            <a
              href={companyData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-all hover:-translate-y-1 group"
            >
              <Instagram className="w-8 h-8 text-[#E4405F] group-hover:scale-110 transition-transform" />
              <span className="text-xs text-muted-foreground">Instagram</span>
            </a>
            <a
              href={companyData.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-all hover:-translate-y-1 group"
            >
              <Twitter className="w-8 h-8 text-[#1DA1F2] group-hover:scale-110 transition-transform" />
              <span className="text-xs text-muted-foreground">Twitter</span>
            </a>
            <a
              href={`mailto:${companyData.email}`}
              className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-all hover:-translate-y-1 group"
            >
              <Mail className="w-8 h-8 text-[#EA4335] group-hover:scale-110 transition-transform" />
              <span className="text-xs text-muted-foreground">Email</span>
            </a>
            <a
              href={`tel:${companyData.phone}`}
              className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-muted transition-all hover:-translate-y-1 group"
            >
              <Phone className="w-8 h-8 text-[#34A853] group-hover:scale-110 transition-transform" />
              <span className="text-xs text-muted-foreground">Phone</span>
            </a>
          </div>
        </div>

        {/* Main Action Links */}
        <div className="space-y-3 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <a
            href={companyData.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button variant="linkCard" className="w-full">
              <Instagram className="w-6 h-6 text-[#E4405F]" />
              <span>Follow us on Instagram</span>
            </Button>
          </a>

          <a
            href={companyData.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button variant="linkCard" className="w-full">
              <MessageCircle className="w-6 h-6 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </Button>
          </a>

          <a
            href={companyData.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button variant="linkCard" className="w-full">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12M20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z"
                  fill="#34A853"
                />
              </svg>
              <span>Download on Play Store</span>
            </Button>
          </a>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground pt-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <p>© 2025 {companyData.name}. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Index;