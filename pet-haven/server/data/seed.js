export const products = [
  { id: "p1", name: "Meadow Organic Dog Food", category: "Premium Food", price: 34.0, rating: 4.9, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=70", tag: "Bestseller", desc: "Grain-free recipe with free-range chicken and garden vegetables." },
  { id: "p2", name: "Nordic Wool Pet Bed", category: "Beds", price: 89.0, rating: 4.8, image: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=800&q=70", tag: "New", desc: "Hand-felted wool bed, naturally temperature-regulating." },
  { id: "p3", name: "Braided Leather Leash", category: "Leashes", price: 42.0, rating: 4.9, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=70", tag: null, desc: "Full-grain leather, brass hardware, ages beautifully." },
  { id: "p4", name: "Ceramic Slow-Feed Bowl", category: "Bowls", price: 28.0, rating: 4.7, image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=70", tag: null, desc: "Stoneware bowl that slows fast eaters and reduces bloat." },
  { id: "p5", name: "Herbal Calm Treats", category: "Treats", price: 16.0, rating: 4.8, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=70", tag: "Bestseller", desc: "Chamomile and valerian treats for anxious moments." },
  { id: "p6", name: "Rope & Cork Tug Toy", category: "Toys", price: 19.0, rating: 4.6, image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=70", tag: null, desc: "Natural rubber cork and organic cotton rope." },
];

export const testimonials = [
  { id: "t1", name: "Sanne de Vries", city: "Amsterdam", rating: 5, text: "The nutrition advice completely changed my old spaniel's energy. This is a real boutique, not a warehouse." },
  { id: "t2", name: "Luca Bianchi", city: "Milan", rating: 5, text: "Click & Collect was ready in an hour and beautifully wrapped. The wool bed is stunning." },
  { id: "t3", name: "Elin Karlsson", city: "Stockholm", rating: 5, text: "Every product feels chosen by someone who actually loves animals. Rare these days." },
];

export const blog = [
  { id: "b1", slug: "reading-a-pet-food-label", title: "How to actually read a pet food label", excerpt: "The three lines that tell you more than the front of the bag ever will.", category: "Nutrition", readingMinutes: 6, date: "2026-05-18", cover: "https://images.unsplash.com/photo-1585846888147-3fe14c130048?auto=format&fit=crop&w=1000&q=70" },
  { id: "b2", slug: "winter-coat-grooming", title: "A gentle winter grooming routine", excerpt: "Keeping a double coat healthy through cold European winters.", category: "Grooming", readingMinutes: 4, date: "2026-04-30", cover: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=70" },
  { id: "b3", slug: "enrichment-small-spaces", title: "Enrichment for pets in small apartments", excerpt: "City-living ideas that keep curious minds busy without the mess.", category: "Wellbeing", readingMinutes: 5, date: "2026-04-12", cover: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1000&q=70" },
];

// In-memory stores for POSTed data (reset on restart)
export const submissions = { contacts: [], subscribers: [] };
