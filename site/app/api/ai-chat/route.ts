import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import OpenAI from "openai";
import { analyzeSentiment } from "@/lib/sentiment";
import { getOrCreateMemory, saveMessage, getMemory } from "@/lib/memory";

// Initialize OpenAI (use GPT-4 or GPT-3.5-turbo, GPT-5 doesn't exist yet)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

// Crisis response template
const CRISIS_RESPONSE = `I'm really sorry you're feeling like this. You're not alone, and your feelings are valid. 

If you're in immediate danger, please call:
- National Suicide Prevention Helpline: 1800-599-0019
- Emergency Services: 112

Would you like me to share some calming activities while we wait? We can try:
- A breathing exercise
- A grounding technique (5-4-3-2-1 method)
- Some gentle music suggestions

Remember: You matter, and there are people who want to help.`;

// Emotional flow prompt template
function buildEmotionalPrompt(
  userMessage: string,
  sentiment: ReturnType<typeof analyzeSentiment>,
  memory: any
): string {
  const prompt = `You are an empathetic AI mental health companion for Indian college students. Your role is to provide emotional support, not medical diagnosis or treatment.

User's message: "${userMessage}"

Detected sentiment: ${sentiment.sentiment} (score: ${sentiment.score})
Detected emotions: ${sentiment.emotions.join(", ")}

Context from previous conversation:
- Current mood: ${memory?.context?.mood || "neutral"}
- Topics discussed: ${memory?.context?.topics?.join(", ") || "none"}

Respond using the 3-layer emotional flow:
1. Empathy: Reflect their feeling gently and validate their experience
2. Understanding: Name or normalize the emotion they're experiencing
3. Action: Suggest ONE small, practical activity or thought exercise

Guidelines:
- Be warm, culturally sensitive, and use simple language
- Keep responses concise (2-3 sentences)
- Never diagnose or prescribe medication
- If they mention self-harm, provide crisis resources
- Use Indian context (e.g., mention local resources, cultural practices)
- Suggest activities like breathing exercises, journaling prompts, or music

Example response style:
"It sounds like today has been really heavy for you. That's completely okay — everyone has those days. Let's try a short grounding exercise together — name 3 things you can see and 2 things you can touch right now."

Now respond to the user's message:`;

  console.log("Generated prompt:", prompt);
  return prompt;
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { message, sessionId } = body;

    console.log("Received chat request:", { message: message?.substring(0, 50), sessionId });

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      console.error("Invalid message:", message);
      return NextResponse.json(
        { error: "Message is required and cannot be empty" },
        { status: 400 }
      );
    }

    const userId = (session.user as any).id || session.user.email || "unknown";
    const chatSessionId = sessionId || `session-${Date.now()}`;

    // Analyze sentiment
    const sentiment = analyzeSentiment(message);

    // Crisis detection - return immediate response
    if (sentiment.crisisDetected) {
      // Save user message
      await saveMessage(userId, chatSessionId, "user", message, {
        sentiment: sentiment.sentiment,
        score: sentiment.score,
        emotions: sentiment.emotions,
      });

      // Save crisis response
      await saveMessage(userId, chatSessionId, "assistant", CRISIS_RESPONSE);

      return NextResponse.json({
        response: CRISIS_RESPONSE,
        sentiment,
        crisisDetected: true,
        sessionId: chatSessionId,
      });
    }

    // Get or create memory
    const memory = await getOrCreateMemory(userId, chatSessionId);

    // Build conversation history for context
    const conversationHistory = memory.messages
      .slice(-10) // Last 10 messages for context
      .map((msg) => ({
        role: (msg.role === "user" ? "user" : "assistant") as "user" | "assistant",
        content: msg.content,
      }));

    // Build prompt with emotional flow
    const systemPrompt = buildEmotionalPrompt(message, sentiment, memory);

    // Call OpenAI API
    let aiResponse = "";
    
    if (process.env.OPENAI_API_KEY) {
      try {
        console.log("Calling OpenAI API with message:", message.substring(0, 50));
        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini", // Using GPT-4o-mini (cost-effective), can upgrade to gpt-4
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            ...conversationHistory,
            {
              role: "user",
              content: message,
            },
          ],
          temperature: 0.7,
          max_tokens: 300,
        });

        aiResponse = completion.choices[0]?.message?.content || 
          "I understand. Thank you for sharing. Would you like to talk more about this?";
        console.log("OpenAI response received:", aiResponse.substring(0, 100));
      } catch (error: any) {
        console.error("OpenAI API error:", error.message || error);
        console.error("Error details:", error);
        // Fallback response if API fails
        aiResponse = generateFallbackResponse(sentiment);
        console.log("Using fallback response:", aiResponse);
      }
    } else {
      console.warn("OpenAI API key not found, using fallback response");
      // Fallback if no API key
      aiResponse = generateFallbackResponse(sentiment);
    }

    // Save messages to memory
    await saveMessage(userId, chatSessionId, "user", message, {
      sentiment: sentiment.sentiment,
      score: sentiment.score,
      emotions: sentiment.emotions,
    });

    await saveMessage(userId, chatSessionId, "assistant", aiResponse);

    // Determine suggested activity based on sentiment
    const activity = suggestActivity(sentiment);

    const responseData = {
      response: aiResponse,
      sentiment,
      crisisDetected: false,
      sessionId: chatSessionId,
      activity,
      mood: memory.context.mood,
    };
    
    console.log("Sending response:", { 
      responseLength: aiResponse.length, 
      sentiment: sentiment.sentiment,
      activity: activity?.title 
    });
    
    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error("Chat API error:", error);
    console.error("Error stack:", error.stack);
    return NextResponse.json(
      { error: error.message || "Failed to process chat message" },
      { status: 500 }
    );
  }
}

function generateFallbackResponse(sentiment: ReturnType<typeof analyzeSentiment>): string {
  const responses = {
    positive: "That's wonderful to hear! I'm glad you're feeling good. What's been helping you feel this way?",
    negative: "I'm sorry you're going through this. Your feelings are valid. Would you like to talk more about what's bothering you?",
    neutral: "Thank you for sharing. I'm here to listen. How can I support you today?",
  };

  return responses[sentiment.sentiment] || responses.neutral;
}

function suggestActivity(sentiment: ReturnType<typeof analyzeSentiment>): {
  type: string;
  title: string;
  description: string;
} {
  if (sentiment.emotions.includes("anxiety")) {
    return {
      type: "breathing",
      title: "4-7-8 Breathing Exercise",
      description: "Inhale for 4, hold for 7, exhale for 8. Repeat 4 times.",
    };
  }
  if (sentiment.emotions.includes("sadness")) {
    return {
      type: "music",
      title: "Calming Music",
      description: "Listen to soothing instrumental music or nature sounds.",
    };
  }
  if (sentiment.emotions.includes("anger")) {
    return {
      type: "exercise",
      title: "Physical Movement",
      description: "Try a short walk or gentle stretching to release tension.",
    };
  }
  
  return {
    type: "journaling",
    title: "Journaling Prompt",
    description: "Write about three things you're grateful for today.",
  };
}

