'use client';

import { useState, useEffect } from 'react';
import { predictMood, getMoodCategory, MoodPrediction } from '@/lib/moodPrediction';

interface MoodPredictorProps {
  text: string;
  type: 'journal' | 'chat';
  onPredictionUpdate?: (prediction: MoodPrediction) => void;
  showDetails?: boolean;
}

export default function MoodPredictor({ 
  text, 
  type, 
  onPredictionUpdate, 
  showDetails = true 
}: MoodPredictorProps) {
  const [prediction, setPrediction] = useState<MoodPrediction | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (!text || text.trim().length === 0) {
      setPrediction(null);
      return;
    }

    setIsAnalyzing(true);
    
    // Debounce analysis to avoid too many calculations
    const timer = setTimeout(() => {
      const moodPrediction = predictMood(text);
      setPrediction(moodPrediction);
      onPredictionUpdate?.(moodPrediction);
      setIsAnalyzing(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [text, onPredictionUpdate]);

  if (!prediction) {
    return (
      <div className="bg-slate-50 rounded-lg p-4">
        <p className="text-slate-500 text-sm">Start writing to see mood analysis...</p>
      </div>
    );
  }

  const moodCategory = getMoodCategory(prediction.score);
  const emoji = prediction.score > 0.7 ? '😊' : 
                prediction.score > 0.5 ? '🙂' :
                prediction.score > 0.3 ? '😐' :
                prediction.score > 0.1 ? '😕' : '😞';

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700">Mood Analysis</h3>
        {isAnalyzing && (
          <div className="flex items-center text-xs text-blue-600">
            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-1"></div>
            Analyzing...
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="text-2xl">{emoji}</div>
        <div>
          <div className="font-semibold text-slate-800">{moodCategory.category}</div>
          <div className="text-xs text-slate-600">
            Score: {Math.round(prediction.score * 100)}% | Confidence: {Math.round(prediction.confidence * 100)}%
          </div>
        </div>
      </div>

      {showDetails && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600">Primary Emotion:</span>
            <span className="font-medium capitalize bg-white px-2 py-1 rounded">
              {prediction.primaryEmotion}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600">Sentiment:</span>
            <span className={`font-medium px-2 py-1 rounded ${
              prediction.sentiment > 0.3 ? 'bg-green-100 text-green-700' :
              prediction.sentiment > -0.3 ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {prediction.sentiment > 0.3 ? 'Positive' :
               prediction.sentiment > -0.3 ? 'Neutral' : 'Negative'}
            </span>
          </div>

          {prediction.breakdown.length > 0 && (
            <div className="mt-3">
              <div className="text-xs text-slate-600 mb-1">Emotion Breakdown:</div>
              <div className="space-y-1">
                {prediction.breakdown.slice(0, 3).map((emotion, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <span className="capitalize text-slate-600">{emotion.emotion}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-300"
                          style={{ width: `${emotion.intensity * 100}%` }}
                        />
                      </div>
                      <span className="text-slate-500 w-8 text-right">
                        {Math.round(emotion.intensity * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}