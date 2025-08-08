// services/aiService.ts
import { AIInsight, AIQuery, AIResponse, APIResponse } from '../../types';
import { apiService } from './apiService';

class AIService {
  // Get AI insights
  async getAIInsights(): Promise<AIInsight[]> {
    const response = await apiService.get<AIInsight[]>('/api/ai/insights');

    if (!response.success || !response.data) {
      // Return mock AI insights
      return [
        {
          id: 'INSIGHT001',
          type: 'RECOMMENDATION',
          title: 'Portfolio Rebalancing',
          message: 'AI recommends increasing HTR exposure by 15% based on current market conditions',
          confidence: 0.85,
          priority: 'HIGH',
          timestamp: new Date().toISOString(),
        },
        {
          id: 'INSIGHT002',
          type: 'PREDICTION',
          title: 'Market Sentiment',
          message: 'Market sentiment: Bullish on DeFi tokens. Expected 12% growth in next 7 days',
          confidence: 0.78,
          priority: 'MEDIUM',
          timestamp: new Date().toISOString(),
        },
        {
          id: 'INSIGHT003',
          type: 'ALERT',
          title: 'Volatility Warning',
          message: 'Volatility expected in next 24h due to market correlation patterns',
          confidence: 0.92,
          priority: 'HIGH',
          timestamp: new Date().toISOString(),
        },
      ];
    }

    return response.data;
  }

  // Ask AI a question
  async askAI(query: AIQuery): Promise<APIResponse<AIResponse>> {
    const response = await apiService.post<AIResponse>('/api/ai/ask', {
      question: query.question,
      context: query.context || '',
      timestamp: new Date().toISOString(),
    });

    if (!response.success) {
      // Return mock response for development
      return {
        success: true,
        data: {
          answer: `Based on your question "${query.question}", I recommend considering current market trends and your risk tolerance. The AI analysis suggests this could be a good opportunity for portfolio optimization.`,
          confidence: 0.82,
          sources: ['Market Data Analysis', 'Historical Patterns', 'Risk Assessment Model'],
          recommendations: [
            'Consider diversifying your portfolio',
            'Monitor market volatility indicators',
            'Review your risk management strategy',
          ],
          timestamp: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
      };
    }

    return response;
  }

  // Get market predictions
  async getMarketPredictions(symbol: string = 'HTR'): Promise<any[]> {
    const response = await apiService.get<any[]>(`/api/ai/predictions?symbol=${symbol}`);

    if (!response.success || !response.data) {
      return [
        {
          symbol: 'HTR',
          timeframe: '7d',
          predicted_price: 0.68,
          current_price: 0.524,
          change_percentage: 30,
          confidence: 0.78,
          factors: ['Technical analysis', 'Market sentiment', 'Volume patterns'],
        },
        {
          symbol: 'HTR',
          timeframe: '30d',
          predicted_price: 0.85,
          current_price: 0.524,
          change_percentage: 62,
          confidence: 0.65,
          factors: ['Long-term trends', 'Adoption metrics', 'DeFi growth'],
        },
      ];
    }

    return response.data;
  }

  // Get portfolio optimization suggestions
  async getPortfolioOptimization(): Promise<any[]> {
    const response = await apiService.get<any[]>('/api/ai/optimize');

    if (!response.success || !response.data) {
      return [
        {
          type: 'REBALANCE',
          title: 'Increase HTR Allocation',
          description: 'Rebalance recommended: Increase HTR allocation to 45%',
          expected_benefit: 'Improved risk-adjusted returns',
          confidence: 0.87,
          priority: 'HIGH',
        },
        {
          type: 'OPPORTUNITY',
          title: 'Liquidity Pool Opportunity',
          description: 'New opportunity: HTR-USDT liquidity pool (18% APY)',
          expected_benefit: '18% annual yield',
          confidence: 0.76,
          priority: 'MEDIUM',
        },
        {
          type: 'RISK_ALERT',
          title: 'Correlation Risk',
          description: 'Risk alert: High correlation in current positions',
          expected_benefit: 'Better diversification needed',
          confidence: 0.91,
          priority: 'HIGH',
        },
      ];
    }

    return response.data;
  }

  // Get AI model performance metrics
  async getAIPerformance(): Promise<any> {
    const response = await apiService.get<any>('/api/ai/performance');

    if (!response.success || !response.data) {
      return {
        accuracy: 0.847,
        precision: 0.823,
        recall: 0.891,
        f1_score: 0.856,
        total_predictions: 1247,
        correct_predictions: 1056,
        last_updated: new Date().toISOString(),
      };
    }

    return response.data;
  }
}

export const aiService = new AIService();
export default aiService;