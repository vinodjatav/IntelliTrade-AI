// types/index.ts
export interface PortfolioData {
  total_value: number;
  active_trades: number;
  ai_performance: number;
  risk_score: number;
  daily_change?: number;
  weekly_change?: number;
  monthly_change?: number;
}

export interface TradeData {
  id: string;
  pair: string;
  type: 'BUY' | 'SELL';
  amount: number;
  price: number;
  status: 'EXECUTING' | 'COMPLETED' | 'CANCELLED' | 'FAILED';
  ai_confidence: number;
  timestamp?: string;
  profit_loss?: number;
  entry_price?: number;
  current_price?: number;
}

export interface SecurityAlert {
  id: string;
  type: 'HIGH_RISK' | 'MEDIUM_RISK' | 'LOW_RISK' | 'INFO';
  address: string;
  risk_score: number;
  description: string;
  timestamp: string;
  acknowledged: boolean;
  activity_type?: string;
  last_seen?: string;
  status?: 'BLOCKED' | 'MONITORING' | 'APPROVED';
}

export interface AIInsight {
  id: string;
  type: 'RECOMMENDATION' | 'PREDICTION' | 'ALERT' | 'ANALYSIS';
  title: string;
  message: string;
  confidence: number;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  data?: any;
}

export interface MarketData {
  symbol: string;
  price: number;
  change_24h: number;
  change_percentage_24h: number;
  volume_24h: number;
  market_cap?: number;
  last_updated: string;
}

export interface TradingStrategy {
  id: string;
  name: string;
  type: 'momentum' | 'mean_reversion' | 'arbitrage' | 'grid';
  description: string;
  risk_level: 'low' | 'medium' | 'high';
  expected_return: number;
  ai_confidence: number;
}

export interface Position {
  id: string;
  symbol: string;
  type: 'LONG' | 'SHORT';
  size: number;
  entry_price: number;
  current_price: number;
  profit_loss: number;
  profit_loss_percentage: number;
  status: 'OPEN' | 'CLOSED';
  ai_status: string;
  created_at: string;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface ChartDataPoint {
  timestamp: string;
  value: number;
  label?: string;
}

export interface AIQuery {
  question: string;
  context?: string;
  user_id?: string;
}

export interface AIResponse {
  answer: string;
  confidence: number;
  sources?: string[];
  recommendations?: string[];
  timestamp: string;
}

// Form interfaces
export interface TradeFormData {
  strategy: string;
  position_size: number;
  risk_level: 'low' | 'medium' | 'high';
  pair?: string;
  type?: 'BUY' | 'SELL';
}

export interface AIQueryFormData {
  question: string;
  context?: string;
}

// API endpoints configuration
export interface APIEndpoints {
  portfolio: string;
  trades: string;
  security: string;
  ai: string;
  market: string;
  positions: string;
}

// Error types
export interface APIError {
  message: string;
  code?: number;
  details?: any;
}

// Component prop types
export interface DashboardProps {
  portfolioData: PortfolioData | null;
  tradesData: TradeData[];
  aiInsights: AIInsight[];
  onRefresh: () => Promise<void>;
  refreshing: boolean;
}

export interface TradingProps {
  portfolioData: PortfolioData | null;
  tradesData: TradeData[];
  onExecuteTrade: (data: TradeFormData) => Promise<APIResponse<TradeData>>;
  onRefresh: () => Promise<void>;
}

export interface SecurityProps {
  securityAlerts: SecurityAlert[];
  onRefresh: () => Promise<void>;
  refreshing: boolean;
}

export interface AIInsightsProps {
  aiInsights: AIInsight[];
  portfolioData: PortfolioData | null;
  onAskAI: (query: AIQuery) => Promise<APIResponse<AIResponse>>;
  onRefresh: () => Promise<void>;
}

export interface HeaderProps {
  onRefresh: () => Promise<void>;
  refreshing: boolean;
  notificationCount: number;
}

export interface NavigationProps {
  currentTab: number;
  onTabChange: (event: React.SyntheticEvent, newValue: number) => void;
}