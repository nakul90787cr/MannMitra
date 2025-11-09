import { sql } from '@vercel/postgres';

// Initialize database tables
export async function initDatabase() {
  try {
    // Users table (extends NextAuth)
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Journal entries
    await sql`
      CREATE TABLE IF NOT EXISTS journal_entries (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        mood INTEGER,
        tags TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Mood entries
    await sql`
      CREATE TABLE IF NOT EXISTS mood_entries (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        mood INTEGER NOT NULL CHECK (mood >= 1 AND mood <= 10),
        note TEXT,
        activities TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Bookings
    await sql`
      CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        counselor_id INTEGER NOT NULL,
        start_time TIMESTAMP NOT NULL,
        end_time TIMESTAMP NOT NULL,
        status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Chat messages
    await sql`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
        content TEXT NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Products
    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        price INTEGER NOT NULL,
        reward_points INTEGER NOT NULL,
        image_url TEXT NOT NULL,
        category TEXT NOT NULL,
        stock INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Orders
    await sql`
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        total_amount INTEGER NOT NULL,
        status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
        shipping_name TEXT NOT NULL,
        shipping_phone TEXT NOT NULL,
        shipping_address TEXT NOT NULL,
        shipping_city TEXT NOT NULL,
        shipping_state TEXT NOT NULL,
        shipping_pincode TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Order items
    await sql`
      CREATE TABLE IF NOT EXISTS order_items (
        id TEXT PRIMARY KEY,
        order_id TEXT NOT NULL,
        product_id TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        price INTEGER NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `;

    // User progress
    await sql`
      CREATE TABLE IF NOT EXISTS user_progress (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        activity_type TEXT NOT NULL CHECK (activity_type IN ('journal', 'mood', 'chat', 'meditation', 'happify')),
        date DATE NOT NULL,
        count INTEGER DEFAULT 1,
        UNIQUE(user_id, activity_type, date),
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Rewards
    await sql`
      CREATE TABLE IF NOT EXISTS rewards (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        points INTEGER NOT NULL,
        reason TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(email)
      )
    `;

    // Create indexes for better performance
    await sql`CREATE INDEX IF NOT EXISTS idx_journal_user ON journal_entries(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_mood_user ON mood_entries(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_user ON chat_messages(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_progress_user ON user_progress(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_rewards_user ON rewards(user_id)`;

    console.log('✅ Database initialized successfully');
    return { success: true };
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    return { success: false, error };
  }
}

// Seed products
export async function seedProducts() {
  const products = [
    {
      id: crypto.randomUUID(),
      name: "Builder Tee",
      description: "Organic cotton · Screen-printed design",
      price: 267,
      reward_points: 2900,
      image_url: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop",
      category: "apparel",
      stock: 50,
    },
    {
      id: crypto.randomUUID(),
      name: "Code & Chill Tee",
      description: "Soft blend · Minimalist graphic",
      price: 244,
      reward_points: 2650,
      image_url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
      category: "apparel",
      stock: 50,
    },
    {
      id: crypto.randomUUID(),
      name: "Infinity Cube Fidget",
      description: "Aluminum alloy · Smooth rotation",
      price: 183,
      reward_points: 1990,
      image_url: "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=600&h=800&fit=crop",
      category: "fidget",
      stock: 100,
    },
    {
      id: crypto.randomUUID(),
      name: "Magnetic Fidget Rings",
      description: "Stainless steel · Set of 3",
      price: 137,
      reward_points: 1490,
      image_url: "https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=600&h=800&fit=crop",
      category: "fidget",
      stock: 75,
    },
    {
      id: crypto.randomUUID(),
      name: "Strategy Board Game",
      description: "2-4 players · 45 min gameplay",
      price: 373,
      reward_points: 4050,
      image_url: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&h=800&fit=crop",
      category: "games",
      stock: 30,
    },
    {
      id: crypto.randomUUID(),
      name: "Team Building Card Game",
      description: "3-8 players · Quick rounds",
      price: 221,
      reward_points: 2400,
      image_url: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=600&h=800&fit=crop",
      category: "games",
      stock: 40,
    },
    {
      id: crypto.randomUUID(),
      name: "Multiplayer Party Game",
      description: "4-10 players · Hilarious fun",
      price: 297,
      reward_points: 3230,
      image_url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=800&fit=crop",
      category: "games",
      stock: 35,
    },
    {
      id: crypto.randomUUID(),
      name: "Puzzle Challenge Set",
      description: "Brain teasers · 5 unique puzzles",
      price: 259,
      reward_points: 2810,
      image_url: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=600&h=800&fit=crop",
      category: "games",
      stock: 60,
    },
    {
      id: crypto.randomUUID(),
      name: "Desk Fidget Spinner",
      description: "Titanium · Ultra-smooth bearings",
      price: 168,
      reward_points: 1820,
      image_url: "https://images.unsplash.com/photo-1621544402532-7a6f8c0f0e28?w=600&h=800&fit=crop",
      category: "fidget",
      stock: 80,
    },
    {
      id: crypto.randomUUID(),
      name: "Classic Hoodie",
      description: "Premium french terry cotton · 3D embroidery",
      price: 677,
      reward_points: 7360,
      image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
      category: "apparel",
      stock: 25,
    },
    {
      id: crypto.randomUUID(),
      name: "Stress Relief Cube",
      description: "6 sides · Multiple textures",
      price: 122,
      reward_points: 1320,
      image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop",
      category: "fidget",
      stock: 90,
    },
    {
      id: crypto.randomUUID(),
      name: "Cooperative Board Game",
      description: "1-5 players · Work together to win",
      price: 411,
      reward_points: 4470,
      image_url: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=600&h=800&fit=crop",
      category: "games",
      stock: 20,
    },
  ];

  try {
    for (const product of products) {
      await sql`
        INSERT INTO products (id, name, description, price, reward_points, image_url, category, stock)
        VALUES (${product.id}, ${product.name}, ${product.description}, ${product.price}, 
                ${product.reward_points}, ${product.image_url}, ${product.category}, ${product.stock})
        ON CONFLICT (id) DO NOTHING
      `;
    }
    console.log('✅ Products seeded successfully');
    return { success: true };
  } catch (error) {
    console.error('❌ Product seeding failed:', error);
    return { success: false, error };
  }
}
