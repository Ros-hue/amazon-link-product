import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroDesk from "@/assets/hero-desk.jpg";
import pBookmarks from "@/assets/p-bookmarks.jpg";
import pCalculator from "@/assets/p-calculator.jpg";
import pSushiCat from "@/assets/p-sushi-cat.jpg";
import pCharms from "@/assets/p-charms.jpg";
import pStationery from "@/assets/p-stationery.jpg";
import pBookmarks2 from "@/assets/p-bookmarks2.jpg";
import pBag from "@/assets/p-bag.jpg";
import pPencilcase from "@/assets/p-pencilcase.jpg";
import pHighlighters from "@/assets/p-highlighters.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

type Category = "All" | "Desk Essentials" | "Cute Decor" | "Daily Use Items";

type Product = {
  id: number;
  title: string;
  emoji: string;
  description: string;
  price: number;
  category: Exclude<Category, "All">;
  image: string;
  url: string;
};

const products: Product[] = [
  { id: 1, title: "Book Magnet Bookmarks", emoji: "🛍️", description: "Magnetic page markers for book lovers", price: 499, category: "Desk Essentials", image: pBookmarks, url: "https://amazon.com" },
  { id: 2, title: "Cute Pocket Calculator", emoji: "🧮", description: "Compact and stylish for students", price: 349, category: "Desk Essentials", image: pCalculator, url: "https://amazon.com" },
  { id: 3, title: "Sushi Cat Mochi Squishy", emoji: "🍣", description: "Squeeze away stress with kawaii cat toy", price: 199, category: "Cute Decor", image: pSushiCat, url: "https://amazon.com" },
  { id: 4, title: "Mixed Resin Anime Charms", emoji: "🎀", description: "DIY jewelry making beads & flatback charms", price: 299, category: "Cute Decor", image: pCharms, url: "https://amazon.com" },
  { id: 5, title: "Pastel Sticky Note Set", emoji: "📝", description: "Soft pastel stationery essentials", price: 249, category: "Desk Essentials", image: pStationery, url: "https://amazon.com" },
  { id: 6, title: "Animal Magnetic Bookmarks", emoji: "🔖", description: "Adorable animal-shaped bookmarks", price: 179, category: "Desk Essentials", image: pBookmarks2, url: "https://amazon.com" },
  { id: 7, title: "Kawaii Carry Bag", emoji: "👜", description: "Cute everyday companion bag", price: 799, category: "Daily Use Items", image: pBag, url: "https://amazon.com" },
  { id: 8, title: "Mini Tote Carry Bag", emoji: "💼", description: "Pastel tote for daily essentials", price: 399, category: "Daily Use Items", image: pBag, url: "https://amazon.com" },
  { id: 9, title: "Canvas Pencil Case Purple", emoji: "🛍️", description: "6-layer hangable pouch, 3 compartments, large capacity", price: 549, category: "Desk Essentials", image: pPencilcase, url: "https://amazon.com" },
  { id: 10, title: "Cat Paw Highlighter Pens", emoji: "🐾", description: "12 colors, dual-tip 2-in-1, pack of 6", price: 299, category: "Desk Essentials", image: pHighlighters, url: "https://amazon.com" },
];

const categories: { name: Category; emoji: string }[] = [
  { name: "All", emoji: "💖" },
  { name: "Desk Essentials", emoji: "✏️" },
  { name: "Cute Decor", emoji: "🍦" },
  { name: "Daily Use Items", emoji: "💡" },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            Cute Finds Hub <span>🌸</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">Adorable & Useful Finds You'll Love 💕</p>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-foreground/80">
          <a href="#home" className="hover:text-primary transition-colors">Home</a>
          <a href="#shop" className="hover:text-primary transition-colors">Shop</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="relative h-[480px] md:h-[560px]">
        <img src={heroDesk} alt="Curated kawaii desk" width={1920} height={900} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-gradient opacity-60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-5xl md:text-7xl font-bold text-white/40 tracking-widest mb-6 hidden md:block">CURATED FOR YOU</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg max-w-3xl leading-tight">
            Discover the cutest and most useful Amazon finds <span>✨</span>
          </h2>
          <p className="mt-4 text-white/90 text-base md:text-lg drop-shadow">Handpicked adorable products just for you</p>
          <a href="#shop" className="mt-8 inline-flex items-center gap-2 bg-white/95 hover:bg-white text-primary font-bold px-8 py-3.5 rounded-full shadow-xl transition-transform hover:scale-105">
            Explore Now 💕
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="aspect-square overflow-hidden bg-muted">
        <img src={p.image} alt={p.title} loading="lazy" width={800} height={800} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="self-start text-xs font-semibold px-3 py-1 rounded-full bg-secondary text-secondary-foreground mb-3">
          {p.category}
        </span>
        <h3 className="font-bold text-foreground text-lg leading-snug">
          {p.title} <span>{p.emoji}</span>
        </h3>
        <p className="text-sm text-muted-foreground mt-2 flex-1">{p.description}</p>
        <div className="flex items-center justify-between mt-4 pt-3">
          <span className="font-bold text-primary text-lg">₹{p.price}</span>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-button-gradient text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full shadow hover:shadow-lg transition-all hover:scale-105">
            Buy on Amazon 🛒
          </a>
        </div>
      </div>
    </article>
  );
}

function Shop() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="shop" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => setActive(c.name)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                active === c.name
                  ? "bg-button-gradient text-primary-foreground shadow-lg scale-105"
                  : "bg-card text-foreground/70 hover:bg-secondary"
              }`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Cute Finds 🛍️</h2>
          <p className="text-muted-foreground mt-2">Handpicked adorable & useful Amazon picks just for you</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 px-6 text-center bg-footer-gradient">
      <div className="max-w-2xl mx-auto">
        <div className="text-5xl mb-4">💖</div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Cute Finds Hub</h2>
        <p className="mt-4 text-foreground/80 text-lg">
          We find the cutest and most useful products on Amazon so you don't have to 💝
        </p>
        <p className="mt-3 text-muted-foreground">
          Every item is handpicked with love to bring joy to your everyday life.
        </p>
        <div className="flex justify-center gap-3 mt-8 text-2xl">
          <span>🌸</span><span>🌸</span><span>🌸</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="py-14 px-6 text-center bg-footer-gradient border-t border-border/50">
      <h3 className="text-2xl font-bold text-primary flex items-center justify-center gap-2">
        Cute Finds Hub <span>🌸</span>
      </h3>
      <a href="mailto:tinytreasure18@gmail.com" className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-full bg-card border border-border text-sm font-semibold text-foreground hover:shadow-md transition-shadow">
        ✉️ tinytreasure18@gmail.com
      </a>
      <div className="flex justify-center gap-5 mt-6 text-primary">
        <a href="#" aria-label="Instagram" className="hover:scale-110 transition-transform">📷</a>
        <a href="#" aria-label="Pinterest" className="hover:scale-110 transition-transform">📌</a>
        <a href="#" aria-label="Website" className="hover:scale-110 transition-transform">🔗</a>
      </div>
      <p className="text-xs text-muted-foreground mt-6">
        © 2026 Cute Finds Hub. Made with 💖 for adorable finds lovers.
      </p>
    </footer>
  );
}

function Index() {
  return (
    <main>
      <Header />
      <Hero />
      <Shop />
      <About />
      <Footer />
    </main>
  );
}
