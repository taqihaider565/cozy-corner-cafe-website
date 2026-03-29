import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const hours = [
  { day: "Monday – Friday", time: "7:00 AM – 9:00 PM" },
  { day: "Saturday", time: "8:00 AM – 10:00 PM" },
  { day: "Sunday", time: "8:00 AM – 6:00 PM" },
];

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    toast({ title: "Message sent! ☕", description: "We'll get back to you soon." });
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <main className="pt-20 md:pt-24">
      <section className="py-12 md:py-16 bg-card text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-3">Get In Touch</h1>
        <p className="text-muted-foreground max-w-md mx-auto">We'd love to hear from you. Drop by, call, or send us a message!</p>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info + Map */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold">Our Location</h3>
                  <p className="text-muted-foreground text-sm">123 Warm Street, Coffee Town, CT 06001</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold">Phone</h3>
                  <p className="text-muted-foreground text-sm">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold">Email</h3>
                  <p className="text-muted-foreground text-sm">hello@thecozybean.com</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="font-heading text-lg font-semibold">Opening Hours</h3>
              </div>
              <div className="space-y-2">
                {hours.map(h => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{h.day}</span>
                    <span className="text-muted-foreground">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-lg overflow-hidden border border-border h-64">
              <iframe
                title="The Cozy Bean Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9503513954!2d-73.9857!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU0LjIiTiA3M8KwNTknMDguNSJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8 h-fit">
            <h2 className="font-heading text-2xl font-bold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="contact-name">Name</Label>
                <Input id="contact-name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required maxLength={100} />
              </div>
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required maxLength={255} />
              </div>
              <div>
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" value={message} onChange={e => setMessage(e.target.value)} placeholder="How can we help?" rows={5} required maxLength={1000} />
              </div>
              <Button type="submit" className="w-full rounded-full">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
