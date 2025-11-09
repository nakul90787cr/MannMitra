import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const products = [
  {
    id: randomUUID(),
    name: "Builder Tee",
    description: "Organic cotton · Screen-printed design",
    price: 267,
    rewardPoints: 2900,
    imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop",
    category: "apparel",
    stock: 50,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Code & Chill Tee",
    description: "Soft blend · Minimalist graphic",
    price: 244,
    rewardPoints: 2650,
    imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
    category: "apparel",
    stock: 50,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Infinity Cube Fidget",
    description: "Aluminum alloy · Smooth rotation",
    price: 183,
    rewardPoints: 1990,
    imageUrl: "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=600&h=800&fit=crop",
    category: "fidget",
    stock: 100,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Magnetic Fidget Rings",
    description: "Stainless steel · Set of 3",
    price: 137,
    rewardPoints: 1490,
    imageUrl: "https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=600&h=800&fit=crop",
    category: "fidget",
    stock: 75,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Strategy Board Game",
    description: "2-4 players · 45 min gameplay",
    price: 373,
    rewardPoints: 4050,
    imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&h=800&fit=crop",
    category: "games",
    stock: 30,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Team Building Card Game",
    description: "3-8 players · Quick rounds",
    price: 221,
    rewardPoints: 2400,
    imageUrl: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=600&h=800&fit=crop",
    category: "games",
    stock: 40,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Multiplayer Party Game",
    description: "4-10 players · Hilarious fun",
    price: 297,
    rewardPoints: 3230,
    imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=800&fit=crop",
    category: "games",
    stock: 35,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Puzzle Challenge Set",
    description: "Brain teasers · 5 unique puzzles",
    price: 259,
    rewardPoints: 2810,
    imageUrl: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=600&h=800&fit=crop",
    category: "games",
    stock: 60,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Desk Fidget Spinner",
    description: "Titanium · Ultra-smooth bearings",
    price: 168,
    rewardPoints: 1820,
    imageUrl: "https://images.unsplash.com/photo-1621544402532-7a6f8c0f0e28?w=600&h=800&fit=crop",
    category: "fidget",
    stock: 80,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Classic Hoodie",
    description: "Premium french terry cotton · 3D embroidery",
    price: 677,
    rewardPoints: 7360,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
    category: "apparel",
    stock: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Stress Relief Cube",
    description: "6 sides · Multiple textures",
    price: 122,
    rewardPoints: 1320,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop",
    category: "fidget",
    stock: 90,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    name: "Cooperative Board Game",
    description: "1-5 players · Work together to win",
    price: 411,
    rewardPoints: 4470,
    imageUrl: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=600&h=800&fit=crop",
    category: "games",
    stock: 20,
    createdAt: new Date().toISOString(),
  },
];

async function seedProducts() {
  const dataDir = path.join(process.cwd(), "data");
  
  // Ensure data directory exists
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }

  const filePath = path.join(dataDir, "products.json");
  await fs.writeFile(filePath, JSON.stringify(products, null, 2), "utf-8");
  
  console.log(`✅ Seeded ${products.length} products to ${filePath}`);
}

seedProducts().catch(console.error);
