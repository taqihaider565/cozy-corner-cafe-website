import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Coffee className="w-6 h-6" />
            <span className="font-heading text-xl font-semibold">The Cozy Bean</span>
          </div>
          <p className="text-primary-foreground/80 text-sm leading-relaxed">
            A warm haven for coffee lovers, students, and professionals.
            Come for the coffee, stay for the comfort.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2">
            {[{ to: "/", label: "Home" }, { to: "/menu", label: "Menu" }, { to: "/contact", label: "Contact" }].map(l => (
              <Link key={l.to} to={l.to} className="block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-primary-foreground/80">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 shrink-0" /> 123 Warm Street, Coffee Town, CT 06001</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> (555) 123-4567</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> hello@thecozybean.com</p>
          </div>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Instagram" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" aria-label="Facebook" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" aria-label="Twitter" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-primary-foreground/20 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} The Cozy Bean. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
