// Simple sentiment analysis and crisis detection
// In production, use a proper NLP library like natural, compromise, or an API

export interface SentimentResult {
  sentiment: "positive" | "negative" | "neutral";
  score: number; // -1 to 1
  emotions: string[];
  crisisDetected: boolean;
  crisisKeywords: string[];
}

const CRISIS_KEYWORDS = [
  "die", "suicide", "kill myself", "end it all", "hopeless", "worthless",
  "no point", "give up", "can't go on", "want to die", "end my life",
  "self harm", "hurt myself", "no reason to live", "better off without me"
];

const EMOTION_KEYWORDS: Record<string, string[]> = {
  anxiety: ["anxious", "worried", "nervous", "panic", "stressed", "overwhelmed"],
  sadness: ["sad", "depressed", "down", "low", "unhappy", "miserable", "crying"],
  anger: ["angry", "mad", "furious", "annoyed", "frustrated", "irritated"],
  fear: ["afraid", "scared", "fearful", "terrified", "worried", "anxious"],
  happiness: ["happy", "joy", "glad", "excited", "great", "wonderful", "amazing"],
  calm: ["calm", "peaceful", "relaxed", "content", "serene", "at ease"],
};

export function analyzeSentiment(text: string): SentimentResult {
  const lowerText = text.toLowerCase();
  
  // Crisis detection
  const crisisKeywords = CRISIS_KEYWORDS.filter(keyword => 
    lowerText.includes(keyword.toLowerCase())
  );
  const crisisDetected = crisisKeywords.length > 0;

  // Emotion detection
  const detectedEmotions: string[] = [];
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      detectedEmotions.push(emotion);
    }
  }

  // Simple sentiment scoring
  const positiveWords = ["good", "great", "happy", "better", "fine", "okay", "well", "love", "like", "enjoy"];
  const negativeWords = ["bad", "terrible", "awful", "hate", "worst", "sad", "angry", "frustrated", "stressed"];
  
  let score = 0;
  positiveWords.forEach(word => {
    if (lowerText.includes(word)) score += 0.1;
  });
  negativeWords.forEach(word => {
    if (lowerText.includes(word)) score -= 0.1;
  });
  
  // Normalize score
  score = Math.max(-1, Math.min(1, score));

  let sentiment: "positive" | "negative" | "neutral" = "neutral";
  if (score > 0.1) sentiment = "positive";
  else if (score < -0.1) sentiment = "negative";

  return {
    sentiment,
    score,
    emotions: detectedEmotions.length > 0 ? detectedEmotions : ["neutral"],
    crisisDetected,
    crisisKeywords,
  };
}

