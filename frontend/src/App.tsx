import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';

// Components
import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import Dashboard from './components/Dashboard/Dashboard';
import TradingInterface from './components/Trading/TradingInterface';


// Types
import { PortfolioData, TradeData, SecurityAlert, AIInsight } from './types';

// Styles
import './App.css';
import LoadingSpinner from './components/Common/CommonComponents';
import portfolioService from './components/services/portfolioService';
import tradingService from './components/services/tradingService';
import aiService from './components/services/aiService';
import securityService from './components/services/securityService';
import ErrorBoundary from './components/Common/ErrorBoundary';
import FraudDetection from './components/Security/FraudDetection';
import AIInsights from './components/AI/AIInsights';
import theme from './theme/theme';

function App() {
  // State management
  const [currentTab, setCurrentTab] = useState<number>(0);
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [tradesData, setTradesData] = useState<TradeData[]>([]);
  const [securityAlerts, setSecurityAlerts] = useState<SecurityAlert[]>([]);
  const [aiInsights, setAIInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Fetch all data from APIs
  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch data from all services in parallel
      const [portfolio, trades, alerts, insights] = await Promise.allSettled([
        portfolioService.getPortfolioData(),
        tradingService.getTrades(),
        securityService.getSecurityAlerts(),
        aiService.getAIInsights(),
      ]);

      // Handle portfolio data
      if (portfolio.status === 'fulfilled') {
        setPortfolioData(portfolio.value);
      } else {
        console.error('Failed to fetch portfolio data:', portfolio.reason);
      }

      // Handle trades data
      if (trades.status === 'fulfilled') {
        setTradesData(trades.value);
      } else {
        console.error('Failed to fetch trades data:', trades.reason);
      }

      // Handle security alerts
      if (alerts.status === 'fulfilled') {
        setSecurityAlerts(alerts.value);
      } else {
        console.error('Failed to fetch security alerts:', alerts.reason);
      }

      // Handle AI insights
      if (insights.status === 'fulfilled') {
        setAIInsights(insights.value);
      } else {
        console.error('Failed to fetch AI insights:', insights.reason);
      }

    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Refresh data
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAllData();
    setRefreshing(false);
  };

  // Initial data fetch
  useEffect(() => {
    fetchAllData();

    // Set up periodic refresh every 30 seconds
    const interval = setInterval(fetchAllData, 30000);

    return () => clearInterval(interval);
  }, []);

  // Handle tab change
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  // Tab components with props
  const getTabComponent = () => {
    switch (currentTab) {
      case 0:
        return (
          <Dashboard
            portfolioData={portfolioData}
            tradesData={tradesData}
            aiInsights={aiInsights}
            onRefresh={handleRefresh}
            refreshing={refreshing}
          />
        );
      case 1:
        return (
          <TradingInterface
            portfolioData={portfolioData}
            tradesData={tradesData}
            onExecuteTrade={(tradeData) => tradingService.executeTrade(tradeData)}
            onRefresh={handleRefresh}
          />
        );
      case 2:
        return (
          <FraudDetection
            securityAlerts={securityAlerts}
            onRefresh={handleRefresh}
            refreshing={refreshing}
          />
        );
      case 3:
        return (
          <AIInsights
            aiInsights={aiInsights}
            portfolioData={portfolioData}
            onAskAI={(question: any) => aiService.askAI(question)}
            onRefresh={handleRefresh}
          />
        );
      default:
        return null;
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <div className="App">
          <Header
            onRefresh={handleRefresh}
            refreshing={refreshing}
            notificationCount={securityAlerts.filter(alert => !alert.acknowledged).length}
          />

          <Navigation
            currentTab={currentTab}
            onTabChange={handleTabChange}
          />

          <Box component="main" sx={{ flexGrow: 1, minHeight: 'calc(100vh - 128px)' }}>
            {error && (
              <Box sx={{ p: 2 }}>
                <div className="error-message">
                  Error: {error}
                  <button onClick={handleRefresh}>Retry</button>
                </div>
              </Box>
            )}

            {getTabComponent()}
          </Box>

          <Box
            component="footer"
            sx={{
              py: 3,
              px: 2,
              mt: 'auto',
              backgroundColor: 'background.paper',
              borderTop: 1,
              borderColor: 'divider',
            }}
          >
            <div style={{ textAlign: 'center', color: '#666', fontSize: '14px' }}>
              © 2025 IntelliTrade AI - Built on Hathor Network • AI-Powered DeFi Trading Platform
            </div>
          </Box>
        </div>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;