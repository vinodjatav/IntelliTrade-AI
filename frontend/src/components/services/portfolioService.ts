// services/portfolioService.ts
import { ChartDataPoint, PortfolioData } from '../../types';
import { apiService } from './apiService';

class PortfolioService {
  // Get portfolio overview data
  async getPortfolioData(): Promise<PortfolioData> {
    const response = await apiService.get<PortfolioData>('/api/portfolio');

    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to fetch portfolio data');
    }

    return response.data;
  }

  // Get portfolio performance history
  async getPerformanceHistory(days: number = 30): Promise<ChartDataPoint[]> {
    const response = await apiService.get<ChartDataPoint[]>(`/api/portfolio/history?days=${days}`);

    if (!response.success || !response.data) {
      // Return mock data if API endpoint doesn't exist yet
      return this.generateMockPerformanceData(days);
    }

    return response.data;
  }

  // Get portfolio allocation
  async getPortfolioAllocation(): Promise<{ asset: string; percentage: number; value: number }[]> {
    const response = await apiService.get<any[]>('/api/portfolio/allocation');

    if (!response.success || !response.data) {
      // Return mock allocation data
      return [
        { asset: 'HTR', percentage: 45, value: 110555.30 },
        { asset: 'ETH', percentage: 30, value: 73703.54 },
        { asset: 'BTC', percentage: 20, value: 49135.69 },
        { asset: 'USDT', percentage: 5, value: 12284.23 },
      ];
    }

    return response.data;
  }

  // Generate mock performance data for development
  private generateMockPerformanceData(days: number): ChartDataPoint[] {
    const data: ChartDataPoint[] = [];
    const startValue = 180000;
    let currentValue = startValue;

    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      // Simulate price movement
      const change = (Math.random() - 0.5) * 0.02; // ±1% daily change
      currentValue *= (1 + change);

      data.push({
        timestamp: date.toISOString(),
        value: Math.round(currentValue * 100) / 100,
        label: date.toLocaleDateString(),
      });
    }

    return data;
  }
}

export const portfolioService = new PortfolioService();
export default portfolioService;