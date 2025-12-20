
import { Profile } from '@prisma/client';

export interface StockRecommendation {
  symbol: string;
  confidenceScore: number;
  reasoning: string;
}

export async function mockStockRecommendation(profile: Profile): Promise<StockRecommendation[]> {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const recommendations: StockRecommendation[] = [];

  // Simple rule-based "AI" logic
  if (profile.age && profile.age < 30) {
    recommendations.push({
      symbol: 'GOTO',
      confidenceScore: 0.85,
      reasoning: 'High growth potential suitable for younger investors with longer time horizon.'
    });
  }

  if (profile.riskProfile === 'HIGH') {
    recommendations.push({
      symbol: 'ANTM',
      confidenceScore: 0.78,
      reasoning: 'Mining sector volatility aligns with high risk tolerance for potential high returns.'
    });
  } else {
    // Low/Medium risk or default
    recommendations.push({
      symbol: 'BBCA',
      confidenceScore: 0.92,
      reasoning: 'Blue chip banking stock offering stability and consistent dividends.'
    });
    recommendations.push({
      symbol: 'TLKM',
      confidenceScore: 0.88,
      reasoning: 'Market leader in telecommunications with strong infrastructure.'
    });
  }

  return recommendations;
}
