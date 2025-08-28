import vader from 'vader-sentiment';

export function analyzeSentiment(text) {
  const intensity = vader.SentimentIntensityAnalyzer.polarity_scores(text);
  return intensity;
}

export function isPositive(text, threshold = 0.3) {
  const sentiment = analyzeSentiment(text);
  return sentiment.compound >= threshold;
}