import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Clock, Wifi } from "lucide-react";
import heroCoffee from "@/assets/hero-coffee.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";
import icedCoffee from "@/assets/iced-coffee.jpg";
import pastry from "@/assets/pastry.jpg";
import tea from "@/assets/tea.jpg";
import sandwich from "@/assets/sandwich.jpg";

interface HomePageProps {
  onOpenLoyalty: () => void;
}

const dailySpecials = [
  { name: "Caramel Macchiato", desc: "Espresso with steamed milk & caramel drizzle", price: "$5.50", img: icedCoffee },
  { name: "Butter Croissant", desc: "Freshly baked, golden & flaky", price: "$3.75", img: pastry },
  { name: "Chamomile Honey Tea", desc: "Soothing blend with local honey", price: "$4.25", img: tea },
];

const instaImages = [heroCoffee, icedCoffee, pastry, cafeInterior, sandwich, tea];

const HomePage = ({ onOpenLoyalty }: HomePageProps) => (
  <main>
    {/* Hero */}
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <img src={heroCoffee} alt="Latte art on a rustic wooden table" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4 max-w-2xl animate-fade-up">
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-warm-cream leading-tight mb-4">
          Your Daily<br />Comfort Cup
        </h1>
        <p className="text-warm-cream/80 text-lg md:text-xl mb-8 font-body">
          Handcrafted drinks, warm atmosphere, and the perfect spot to unwind or get things done.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={onOpenLoyalty} size="lg" className="rounded-full px-8 text-base">
            Join Loyalty Program
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-base border-warm-cream/40 text-warm-cream hover:bg-warm-cream/10 hover:text-warm-cream">
            <Link to="/menu">View Menu <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Features Strip */}
    <section className="bg-primary text-primary-foreground py-6">
      <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-sm">
        <span className="flex items-center gap-2"><Wifi className="w-4 h-4" /> Free Wi-Fi</span>
        <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Open 7am – 9pm</span>
        <span className="flex items-center gap-2"><Star className="w-4 h-4" /> Locally Roasted</span>
      </div>
    </section>

    {/* Daily Specials */}
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-3">Today's Specials</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-md mx-auto">Hand-picked by our baristas, fresh every day</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dailySpecials.map((item) => (
            <div key={item.name} className="bg-card rounded-lg overflow-hidden hover-lift border border-border">
              <img src={item.img} alt={item.name} className="w-full h-56 object-cover" loading="lazy" width={640} height={640} />
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-heading text-lg font-semibold">{item.name}</h3>
                  <span className="text-accent font-semibold">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* About */}
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img src={cafeInterior} alt="Cozy cafe interior with warm lighting" className="rounded-lg w-full h-80 md:h-96 object-cover" loading="lazy" width={800} height={600} />
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">More Than Just Coffee</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The Cozy Bean is your neighborhood hideaway — a space designed for comfort, creativity, and connection. Whether you're studying for finals, catching up with friends, or just savoring a quiet moment, we've got the perfect seat waiting for you.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We source our beans from local roasters, bake our pastries fresh every morning, and believe that every cup should feel like a warm hug.
          </p>
          <Button asChild variant="outline" className="rounded-full px-6">
            <Link to="/contact">Visit Us <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Instagram Grid */}
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-3">Follow Our Journey</h2>
        <p className="text-muted-foreground text-center mb-10">@thecozybean on Instagram</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {instaImages.map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-md group cursor-pointer">
              <img src={img} alt={`Instagram post ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default HomePage;
