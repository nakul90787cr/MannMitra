import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const DATA_DIR = path.join(process.cwd(), "data");

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

// Generic read/write functions
async function readData<T>(filename: string): Promise<T[]> {
  try {
    await ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeData<T>(filename: string, data: T[]): Promise<void> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// Data Models
export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  mood?: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface MoodEntry {
  id: string;
  userId: string;
  mood: number;
  note?: string;
  activities?: string[];
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  counselorId: number;
  startTime: string;
  endTime: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  notes?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rewardPoints: number;
  imageUrl: string;
  category: string;
  stock: number;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  products: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  activityType: "journal" | "mood" | "chat" | "meditation" | "happify";
  date: string;
  count: number;
}

export interface Reward {
  id: string;
  userId: string;
  points: number;
  reason: string;
  createdAt: string;
}

// Journal Entry Functions
export async function createJournalEntry(entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">): Promise<JournalEntry> {
  const entries = await readData<JournalEntry>("journals.json");
  const newEntry: JournalEntry = {
    ...entry,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  entries.push(newEntry);
  await writeData("journals.json", entries);
  return newEntry;
}

export async function getJournalEntries(userId: string): Promise<JournalEntry[]> {
  const entries = await readData<JournalEntry>("journals.json");
  return entries.filter((e) => e.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateJournalEntry(id: string, userId: string, updates: Partial<JournalEntry>): Promise<JournalEntry | null> {
  const entries = await readData<JournalEntry>("journals.json");
  const index = entries.findIndex((e) => e.id === id && e.userId === userId);
  if (index === -1) return null;
  
  entries[index] = {
    ...entries[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await writeData("journals.json", entries);
  return entries[index];
}

export async function deleteJournalEntry(id: string, userId: string): Promise<boolean> {
  const entries = await readData<JournalEntry>("journals.json");
  const filtered = entries.filter((e) => !(e.id === id && e.userId === userId));
  if (filtered.length === entries.length) return false;
  await writeData("journals.json", filtered);
  return true;
}

// Mood Entry Functions
export async function createMoodEntry(entry: Omit<MoodEntry, "id" | "createdAt">): Promise<MoodEntry> {
  const entries = await readData<MoodEntry>("moods.json");
  const newEntry: MoodEntry = {
    ...entry,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  entries.push(newEntry);
  await writeData("moods.json", entries);
  return newEntry;
}

export async function getMoodEntries(userId: string, days?: number): Promise<MoodEntry[]> {
  const entries = await readData<MoodEntry>("moods.json");
  let filtered = entries.filter((e) => e.userId === userId);
  
  if (days) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    filtered = filtered.filter((e) => new Date(e.createdAt) >= cutoffDate);
  }
  
  return filtered.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

// Booking Functions
export async function createBooking(booking: Omit<Booking, "id" | "createdAt" | "status">): Promise<Booking> {
  const bookings = await readData<Booking>("bookings.json");
  const newBooking: Booking = {
    ...booking,
    id: randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  await writeData("bookings.json", bookings);
  return newBooking;
}

export async function getBookings(userId: string): Promise<Booking[]> {
  const bookings = await readData<Booking>("bookings.json");
  return bookings.filter((b) => b.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getBookingsByCounselor(counselorId: number): Promise<Booking[]> {
  const bookings = await readData<Booking>("bookings.json");
  return bookings.filter((b) => b.counselorId === counselorId);
}

export async function updateBookingStatus(id: string, status: Booking["status"]): Promise<Booking | null> {
  const bookings = await readData<Booking>("bookings.json");
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) return null;
  
  bookings[index].status = status;
  await writeData("bookings.json", bookings);
  return bookings[index];
}

// Chat Message Functions
export async function saveChatMessage(message: Omit<ChatMessage, "id" | "timestamp">): Promise<ChatMessage> {
  const messages = await readData<ChatMessage>("chat-messages.json");
  const newMessage: ChatMessage = {
    ...message,
    id: randomUUID(),
    timestamp: new Date().toISOString(),
  };
  messages.push(newMessage);
  await writeData("chat-messages.json", messages);
  return newMessage;
}

export async function getChatHistory(userId: string, limit?: number): Promise<ChatMessage[]> {
  const messages = await readData<ChatMessage>("chat-messages.json");
  let filtered = messages.filter((m) => m.userId === userId).sort((a, b) => 
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
  
  if (limit) {
    filtered = filtered.slice(-limit);
  }
  
  return filtered;
}

// Product Functions
export async function getProducts(): Promise<Product[]> {
  return await readData<Product>("products.json");
}

export async function getProduct(id: string): Promise<Product | null> {
  const products = await readData<Product>("products.json");
  return products.find((p) => p.id === id) || null;
}

export async function updateProductStock(id: string, quantity: number): Promise<Product | null> {
  const products = await readData<Product>("products.json");
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  
  products[index].stock += quantity;
  await writeData("products.json", products);
  return products[index];
}

// Order Functions
export async function createOrder(order: Omit<Order, "id" | "createdAt" | "updatedAt" | "status">): Promise<Order> {
  const orders = await readData<Order>("orders.json");
  const newOrder: Order = {
    ...order,
    id: randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  orders.push(newOrder);
  await writeData("orders.json", orders);
  return newOrder;
}

export async function getOrders(userId: string): Promise<Order[]> {
  const orders = await readData<Order>("orders.json");
  return orders.filter((o) => o.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateOrderStatus(id: string, status: Order["status"]): Promise<Order | null> {
  const orders = await readData<Order>("orders.json");
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return null;
  
  orders[index].status = status;
  orders[index].updatedAt = new Date().toISOString();
  await writeData("orders.json", orders);
  return orders[index];
}

// User Progress Functions
export async function trackActivity(userId: string, activityType: UserProgress["activityType"]): Promise<void> {
  const progress = await readData<UserProgress>("progress.json");
  const today = new Date().toISOString().split("T")[0];
  
  const existing = progress.find(
    (p) => p.userId === userId && p.activityType === activityType && p.date === today
  );
  
  if (existing) {
    existing.count++;
  } else {
    progress.push({
      id: randomUUID(),
      userId,
      activityType,
      date: today,
      count: 1,
    });
  }
  
  await writeData("progress.json", progress);
}

export async function getUserProgress(userId: string, days: number = 30): Promise<UserProgress[]> {
  const progress = await readData<UserProgress>("progress.json");
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  const cutoff = cutoffDate.toISOString().split("T")[0];
  
  return progress.filter((p) => p.userId === userId && p.date >= cutoff);
}

// Reward Functions
export async function addRewardPoints(userId: string, points: number, reason: string): Promise<Reward> {
  const rewards = await readData<Reward>("rewards.json");
  const newReward: Reward = {
    id: randomUUID(),
    userId,
    points,
    reason,
    createdAt: new Date().toISOString(),
  };
  rewards.push(newReward);
  await writeData("rewards.json", rewards);
  return newReward;
}

export async function getUserRewards(userId: string): Promise<Reward[]> {
  const rewards = await readData<Reward>("rewards.json");
  return rewards.filter((r) => r.userId === userId);
}

export async function getTotalRewardPoints(userId: string): Promise<number> {
  const rewards = await getUserRewards(userId);
  return rewards.reduce((sum, r) => sum + r.points, 0);
}
