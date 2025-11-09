// Memory storage structure for AI chat
// In production, use Supabase or Firebase

export interface ChatMemory {
  userId: string;
  sessionId: string;
  messages: Array<{
    role: "user" | "assistant";
    content: string;
    timestamp: string;
    sentiment?: {
      sentiment: string;
      score: number;
      emotions: string[];
    };
  }>;
  context: {
    mood: string;
    topics: string[];
    preferences: Record<string, any>;
  };
  createdAt: string;
  updatedAt: string;
}

// In-memory storage for demo (replace with database in production)
const memoryStore: Map<string, ChatMemory> = new Map();

export async function getOrCreateMemory(userId: string, sessionId?: string): Promise<ChatMemory> {
  const id = sessionId || `session-${Date.now()}`;
  const key = `${userId}-${id}`;

  if (memoryStore.has(key)) {
    return memoryStore.get(key)!;
  }

  const memory: ChatMemory = {
    userId,
    sessionId: id,
    messages: [],
    context: {
      mood: "neutral",
      topics: [],
      preferences: {},
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  memoryStore.set(key, memory);
  return memory;
}

export async function saveMessage(
  userId: string,
  sessionId: string,
  role: "user" | "assistant",
  content: string,
  sentiment?: { sentiment: string; score: number; emotions: string[] }
): Promise<void> {
  const key = `${userId}-${sessionId}`;
  const memory = memoryStore.get(key);

  if (!memory) {
    await getOrCreateMemory(userId, sessionId);
    return saveMessage(userId, sessionId, role, content, sentiment);
  }

  memory.messages.push({
    role,
    content,
    timestamp: new Date().toISOString(),
    sentiment,
  });

  // Update context based on recent messages
  if (sentiment) {
    memory.context.mood = sentiment.sentiment;
    if (sentiment.emotions.length > 0) {
      memory.context.topics = [...new Set([...memory.context.topics, ...sentiment.emotions])];
    }
  }

  memory.updatedAt = new Date().toISOString();
  memoryStore.set(key, memory);
}

export async function getMemory(userId: string, sessionId: string): Promise<ChatMemory | null> {
  const key = `${userId}-${sessionId}`;
  return memoryStore.get(key) || null;
}


