import { useState } from "react";
import { Coffee, Leaf, Croissant, Sandwich } from "lucide-react";

const categories = [
  {
    id: "coffee", label: "Coffee", icon: Coffee,
    items: [
      { name: "House Drip", desc: "Smooth, medium-roast blend brewed fresh", price: "$3.00" },
      { name: "Espresso", desc: "Rich and bold single or double shot", price: "$3.50" },
      { name: "Cappuccino", desc: "Espresso with steamed milk foam", price: "$4.75" },
      { name: "Caramel Macchiato", desc: "Vanilla, steamed milk, espresso & caramel drizzle", price: "$5.50" },
      { name: "Cold Brew", desc: "Slow-steeped for 18 hours, smooth & refreshing", price: "$4.50" },
      { name: "Mocha Latte", desc: "Espresso, chocolate, steamed milk & whipped cream", price: "$5.75" },
    ],
  },
  {
    id: "tea", label: "Tea", icon: Leaf,
    items: [
      { name: "English Breakfast", desc: "Classic black tea, full-bodied & malty", price: "$3.25" },
      { name: "Chamomile Honey", desc: "Soothing chamomile with local honey", price: "$4.25" },
      { name: "Matcha Latte", desc: "Ceremonial grade matcha with oat milk", price: "$5.00" },
      { name: "Chai Latte", desc: "Spiced chai with steamed milk", price: "$4.75" },
    ],
  },
  {
    id: "pastries", label: "Pastries", icon: Croissant,
    items: [
      { name: "Butter Croissant", desc: "Freshly baked, golden & flaky", price: "$3.75" },
      { name: "Blueberry Muffin", desc: "Loaded with fresh blueberries", price: "$3.50" },
      { name: "Cinnamon Roll", desc: "Warm, gooey, with cream cheese glaze", price: "$4.25" },
      { name: "Banana Bread", desc: "Moist, with walnuts & a hint of vanilla", price: "$3.25" },
    ],
  },
  {
    id: "sandwiches", label: "Sandwiches", icon: Sandwich,
    items: [
      { name: "Avocado Toast", desc: "Sourdough, smashed avo, chili flakes, micro greens", price: "$7.50" },
      { name: "Caprese Panini", desc: "Fresh mozzarella, tomato, basil & pesto", price: "$8.25" },
      { name: "Turkey Club", desc: "Roasted turkey, bacon, lettuce, tomato on ciabatta", price: "$9.00" },
      { name: "Grilled Cheese", desc: "Three-cheese blend on sourdough with tomato soup", price: "$7.00" },
    ],
  },
];

const MenuPage = () => {
  const [active, setActive] = useState("coffee");

  return (
    <main className="pt-20 md:pt-24">
      {/* Header */}
      <section className="py-12 md:py-16 bg-card text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-3">Our Menu</h1>
        <p className="text-muted-foreground max-w-md mx-auto">Crafted with care, served with love. Every item is made fresh daily.</p>
      </section>

      {/* Category Tabs */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === cat.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card text-muted-foreground hover:bg-secondary border border-border"
                }`}
              >
                <Icon className="w-4 h-4" /> {cat.label}
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        {categories.filter(c => c.id === active).map(cat => (
          <div key={cat.id} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {cat.items.map(item => (
              <div
                key={item.name}
                className="bg-card border border-border rounded-lg p-5 hover-lift cursor-default"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-heading text-lg font-semibold">{item.name}</h3>
                  <span className="text-accent font-bold text-sm shrink-0 ml-3">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
};

export default MenuPage;
