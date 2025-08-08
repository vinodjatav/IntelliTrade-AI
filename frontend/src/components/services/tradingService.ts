// services/tradingService.ts
import { APIResponse, MarketData, Position, TradeData, TradeFormData, TradingStrategy } from '../../types';
import { apiService } from './apiService';

class TradingService {
  // Get all trades
  async getTrades(limit: number = 50): Promise<TradeData[]> {
    const response = await apiService.get<TradeData[]>(`/api/trades?limit=${limit}`);

    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to fetch trades');
    }

    return response.data;
  }

  // Execute a new trade
  async executeTrade(tradeData: TradeFormData): Promise<APIResponse<TradeData>> {
    const response = await apiService.post<TradeData>('/api/trades/execute', {
      strategy: tradeData.strategy,
      position_size: tradeData.position_size,
      risk_level: tradeData.risk_level,
      pair: tradeData.pair || 'HTR/USDT',
      type: tradeData.type || 'BUY',
      timestamp: new Date().toISOString(),
    });

    return response;
  }

  // Get active positions
  async getPositions(): Promise<Position[]> {
    const response = await apiService.get<Position[]>('/api/positions');

    if (!response.success || !response.data) {
      // Return mock positions data
      return [
        {
          id: 'POS001',
          symbol: 'HTR/USDT',
          type: 'LONG',
          size: 50000,
          entry_price: 0.495,
          current_price: 0.524,
          profit_loss: 2900,
          profit_loss_percentage: 5.86,
          status: 'OPEN',
          ai_status: 'AI Monitoring',
          created_at: new Date().toISOString(),
        },
        {
          id: 'POS002',
          symbol: 'ETH/HTR',
          type: 'SHORT',
          size: 2.5,
          entry_price: 5680.45,
          current_price: 5623.12,
          profit_loss: 143.33,
          profit_loss_percentage: 1.01,
          status: 'OPEN',
          ai_status: 'AI Optimizing',
          created_at: new Date().toISOString(),
        },
      ];
    }

    return response.data;
  }

  // Close a position
  async closePosition(positionId: string): Promise<APIResponse<any>> {
    return await apiService.post(`/api/positions/${positionId}/close`, {
      timestamp: new Date().toISOString(),
    });
  }

  // Get trading strategies
  async getStrategies(): Promise<TradingStrategy[]> {
    const response = await apiService.get<TradingStrategy[]>('/api/strategies');

    if (!response.success || !response.data) {
      // Return mock strategies
      return [
        {
          id: 'momentum',
          name: 'Momentum Trading',
          type: 'momentum',
          description: 'AI-driven momentum trading based on price trends and volume analysis',
          risk_level: 'medium',
          expected_return: 15.5,
          ai_confidence: 0.85,
        },
        {
          id: 'mean_reversion',
          name: 'Mean Reversion',
          type: 'mean_reversion',
          description: 'Statistical arbitrage strategy identifying overbought/oversold conditions',
          risk_level: 'low',
          expected_return: 8.2,
          ai_confidence: 0.92,
        },
        {
          id: 'arbitrage',
          name: 'Cross-Exchange Arbitrage',
          type: 'arbitrage',
          description: 'Exploit price differences across multiple exchanges',
          risk_level: 'low',
          expected_return: 12.1,
          ai_confidence: 0.94,
        },
      ];
    }

    return response.data;
  }

  // Get market data
  async getMarketData(symbol: string = 'HTR/USDT'): Promise<MarketData> {
    const response = await apiService.get<MarketData>(`/api/market/${symbol}`);

    if (!response.success || !response.data) {
      // Return mock market data
      return {
        symbol: 'HTR/USDT',
        price: 0.524,
        change_24h: 0.026,
        change_percentage_24h: 5.2,
        volume_24h: 1250000,
        market_cap: 157800000,
        last_updated: new Date().toISOString(),
      };
    }

    return response.data;
  }

  // Get AI trade recommendations
  async getAIRecommendations(): Promise<any[]> {
    const response = await apiService.get<any[]>('/api/ai/recommendations');

    if (!response.success || !response.data) {
      return [
        {
          type: 'BUY',
          symbol: 'HTR/USDT',
          confidence: 0.89,
          reason: 'Strong bullish momentum detected with high trading volume',
          expected_gain: 12.5,
          risk_level: 'medium',
          timeframe: '7d',
        },
      ];
    }

    return response.data;
  }
}

export const tradingService = new TradingService();
export default tradingService;