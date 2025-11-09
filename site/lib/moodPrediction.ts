/**
 * Mood Prediction Model
 * Uses sentiment analysis + emotion weighting to produce numerical mood scores
 * Based on journal entries and chat conversations
 */

export interface EmotionWeight {
  joy: number;
  sadness: number;
  anxiety: number;
  calm: number;
  anger: number;
  fear: number;
  surprise: number;
  disgust: number;
}

export interface SentimentScore {
  polarity: number; // -1 to +1
  emotion: keyof EmotionWeight;
  intensity: number; // 0 to 1
}

export interface MoodPrediction {
  score: number; // 0 to 1
  sentiment: number; // -1 to +1
  primaryEmotion: keyof EmotionWeight;
  confidence: number;
  breakdown: SentimentScore[];
}

// Emotion weights for mood calculation
const EMOTION_WEIGHTS: EmotionWeight = {
  joy: 0.8,
  sadness: -0.7,
  anxiety: -0.5,
  calm: 0.5,
  anger: -0.8,
  fear: -0.6,
  surprise: 0.1,
  disgust: -0.7
};

// Keyword-based emotion detection with intensity
const EMOTION_KEYWORDS: Record<keyof EmotionWeight, Array<[string, number]>> = {
  joy: [
    ['happy', 0.8], ['joy', 0.9], ['excited', 0.8], ['great', 0.7],
    ['amazing', 0.9], ['wonderful', 0.8], ['fantastic', 0.8], ['awesome', 0.8],
    ['good', 0.6], ['positive', 0.7], ['optimistic', 0.7], ['cheerful', 0.8],
    ['delighted', 0.9], ['thrilled', 0.8], ['pleased', 0.7], ['content', 0.6]
  ],
  sadness: [
    ['sad', 0.8], ['depressed', 0.9], ['down', 0.7], ['blue', 0.6],
    ['unhappy', 0.8], ['miserable', 0.9], ['gloomy', 0.7], ['melancholy', 0.7],
    ['heartbroken', 0.9], ['devastated', 0.9], ['disappointed', 0.7], ['lonely', 0.8]
  ],
  anxiety: [
    ['anxious', 0.8], ['worried', 0.7], ['nervous', 0.7], ['stressed', 0.8],
    ['tense', 0.6], ['uneasy', 0.7], ['apprehensive', 0.7], ['panic', 0.9],
    ['overwhelmed', 0.8], ['concerned', 0.6]
  ],
  calm: [
    ['calm', 0.8], ['peaceful', 0.8], ['relaxed', 0.7], ['serene', 0.8],
    ['tranquil', 0.8], ['composed', 0.7], ['balanced', 0.7], ['centered', 0.7]
  ],
  anger: [
    ['angry', 0.8], ['mad', 0.7], ['furious', 0.9], ['rage', 0.9],
    ['irritated', 0.7], ['annoyed', 0.6], ['frustrated', 0.7], ['outraged', 0.9]
  ],
  fear: [
    ['afraid', 0.8], ['scared', 0.8], ['terrified', 0.9], ['frightened', 0.8],
    ['worried', 0.6], ['anxious', 0.6], ['nervous', 0.6]
  ],
  surprise: [
    ['surprised', 0.7], ['shocked', 0.8], ['amazed', 0.7], ['astonished', 0.8],
    ['unexpected', 0.6]
  ],
  disgust: [
    ['disgusted', 0.8], ['revolted', 0.9], ['repulsed', 0.8], ['nauseated', 0.7],
    ['sickened', 0.8]
  ]
};

// Emoji mapping for mood enhancement
const EMOJI_MAP: Record<string, keyof EmotionWeight> = {
  '😊': 'joy', '😄': 'joy', '🎉': 'joy', '❤️': 'joy', '💕': 'joy',
  '😢': 'sadness', '😭': 'sadness', '💔': 'sadness', '😞': 'sadness',
  '😰': 'anxiety', '😟': 'anxiety', '😨': 'fear',
  '😌': 'calm', '🧘': 'calm', '✨': 'calm',
  '😠': 'anger', '😡': 'anger', '🤬': 'anger',
  '😲': 'surprise', '😮': 'surprise',
  '🤢': 'disgust', '😖': 'disgust'
};

/**
 * Preprocess text by cleaning and standardizing
 */
function preprocessText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ') // Keep word characters and spaces only
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Detect emotions from text using keyword matching
 */
function detectEmotions(text: string): SentimentScore[] {
  const scores: SentimentScore[] = [];
  const processedText = preprocessText(text);
  
  // Check for emojis first
  Object.entries(EMOJI_MAP).forEach(([emoji, emotion]) => {
    if (text.includes(emoji)) {
      scores.push({
        polarity: EMOTION_WEIGHTS[emotion],
        emotion,
        intensity: 0.8
      });
    }
  });
  
  // Check for keywords
  (Object.keys(EMOTION_KEYWORDS) as Array<keyof EmotionWeight>).forEach(emotion => {
    const keywords = EMOTION_KEYWORDS[emotion];
    keywords.forEach(([keyword, intensity]) => {
      if (processedText.includes(keyword.toLowerCase())) {
        scores.push({
          polarity: EMOTION_WEIGHTS[emotion],
          emotion,
          intensity
        });
      }
    });
  });
  
  return scores;
}

/**
 * Calculate sentiment polarity using basic sentiment analysis
 */
function calculateSentiment(text: string): number {
  const positiveWords = [
    'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome',
    'positive', 'optimistic', 'happy', 'joy', 'love', 'like', 'enjoy', 'best',
    'perfect', 'beautiful', 'nice', 'better', 'improve', 'success', 'win'
  ];
  
  const negativeWords = [
    'bad', 'terrible', 'awful', 'horrible', 'worst', 'hate', 'dislike',
    'negative', 'pessimistic', 'sad', 'angry', 'mad', 'upset', 'disappointed',
    'fail', 'problem', 'issue', 'difficult', 'hard', 'pain', 'hurt'
  ];
  
  const processedText = preprocessText(text);
  let score = 0;
  let count = 0;
  
  positiveWords.forEach(word => {
    const matches = (processedText.match(new RegExp(word, 'g')) || []).length;
    score += matches * 0.1;
    count += matches;
  });
  
  negativeWords.forEach(word => {
    const matches = (processedText.match(new RegExp(word, 'g')) || []).length;
    score -= matches * 0.1;
    count += matches;
  });
  
  // Normalize to -1 to +1 range
  if (count === 0) return 0;
  return Math.max(-1, Math.min(1, score));
}

/**
 * Split text into sentences for more granular analysis
 */
function splitIntoSentences(text: string): string[] {
  return text
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

/**
 * Main mood prediction function
 */
export function predictMood(text: string): MoodPrediction {
  if (!text || text.trim().length === 0) {
    return {
      score: 0.5,
      sentiment: 0,
      primaryEmotion: 'calm',
      confidence: 0,
      breakdown: []
    };
  }
  
  // Step 1: Preprocess text
  const sentences = splitIntoSentences(text);
  const fullText = text;
  
  // Step 2: Get sentiment and emotion scores for each sentence
  const allScores: SentimentScore[] = [];
  
  sentences.forEach(sentence => {
    const emotions = detectEmotions(sentence);
    allScores.push(...emotions);
  });
  
  // Also analyze full text for overall sentiment
  const overallSentiment = calculateSentiment(fullText);
  const overallEmotions = detectEmotions(fullText);
  
  // Step 3: Combine scores
  let weightedScore = 0;
  let totalWeight = 0;
  
  if (allScores.length > 0) {
    allScores.forEach(score => {
      const weight = Math.abs(EMOTION_WEIGHTS[score.emotion]);
      weightedScore += EMOTION_WEIGHTS[score.emotion] * score.intensity * weight;
      totalWeight += weight;
    });
  }
  
  // Add overall sentiment as fallback
  if (totalWeight === 0) {
    weightedScore = overallSentiment;
    totalWeight = 1;
  }
  
  // Calculate final mood score
  const rawScore = totalWeight > 0 ? weightedScore / totalWeight : overallSentiment;
  const normalizedScore = (rawScore + 1) / 2; // Normalize to 0-1 range
  
  // Step 4: Determine primary emotion
  const emotionCounts: Record<keyof EmotionWeight, number> = {
    joy: 0, sadness: 0, anxiety: 0, calm: 0, anger: 0, fear: 0, surprise: 0, disgust: 0
  };
  
  allScores.forEach(score => {
    emotionCounts[score.emotion] += score.intensity;
  });
  
  const primaryEmotion = Object.keys(emotionCounts).reduce((a, b) => 
    emotionCounts[a as keyof EmotionWeight] > emotionCounts[b as keyof EmotionWeight] ? a : b
  ) as keyof EmotionWeight;
  
  // Calculate confidence based on number of detected emotions
  const confidence = Math.min(1, allScores.length * 0.2);
  
  return {
    score: Math.max(0, Math.min(1, normalizedScore)),
    sentiment: rawScore,
    primaryEmotion,
    confidence,
    breakdown: allScores
  };
}

/**
 * Aggregate mood scores over time
 */
export function aggregateMoodScores(predictions: MoodPrediction[]): {
  dailyAverage: number;
  trend: 'improving' | 'declining' | 'stable';
  volatility: number;
} {
  if (predictions.length === 0) {
    return { dailyAverage: 0.5, trend: 'stable', volatility: 0 };
  }
  
  const scores = predictions.map(p => p.score);
  const dailyAverage = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  
  // Calculate trend
  const recentScores = scores.slice(-7); // Last 7 predictions
  const olderScores = scores.slice(-14, -7); // Previous 7 predictions
  
  const recentAvg = recentScores.length > 0 ? recentScores.reduce((a, b) => a + b, 0) / recentScores.length : dailyAverage;
  const olderAvg = olderScores.length > 0 ? olderScores.reduce((a, b) => a + b, 0) / olderScores.length : dailyAverage;
  
  let trend: 'improving' | 'declining' | 'stable' = 'stable';
  if (recentAvg > olderAvg + 0.1) trend = 'improving';
  else if (recentAvg < olderAvg - 0.1) trend = 'declining';
  
  // Calculate volatility (standard deviation)
  const variance = scores.reduce((sum, score) => sum + Math.pow(score - dailyAverage, 2), 0) / scores.length;
  const volatility = Math.sqrt(variance);
  
  return { dailyAverage, trend, volatility };
}

/**
 * Get mood category and color based on score
 */
export function getMoodCategory(score: number): {
  category: string;
  color: string;
  emoji: string;
  description: string;
} {
  if (score >= 0.8) {
    return {
      category: 'Excellent',
      color: 'text-green-600',
      emoji: '😊',
      description: 'Feeling fantastic and very positive'
    };
  } else if (score >= 0.6) {
    return {
      category: 'Good',
      color: 'text-green-500',
      emoji: '😄',
      description: 'Feeling good and positive'
    };
  } else if (score >= 0.4) {
    return {
      category: 'Neutral',
      color: 'text-yellow-500',
      emoji: '😐',
      description: 'Feeling okay, neither particularly good nor bad'
    };
  } else if (score >= 0.2) {
    return {
      category: 'Low',
      color: 'text-orange-500',
      emoji: '😕',
      description: 'Feeling a bit down or stressed'
    };
  } else {
    return {
      category: 'Poor',
      color: 'text-red-500',
      emoji: '😞',
      description: 'Feeling quite negative or distressed'
    };
  }
}