// components/Dashboard/Dashboard.tsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Box,
  Typography,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  AccountBalance,
  TrendingUp,
  Psychology,
  Security,
} from '@mui/icons-material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { DashboardProps, ChartDataPoint } from '../../types';
import portfolioService from '../services/portfolioService';
import AIInsightsPanel from '../AI/AIInsightsPanel';
import RecentTrades from './RecentTrades';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC<DashboardProps> = ({
  portfolioData,
  tradesData,
  aiInsights,
  onRefresh,
  refreshing,
}) => {
  const [performanceData, setPerformanceData] = useState<ChartDataPoint[]>([]);
  const [allocationData, setAllocationData] = useState<any[]>([]);

  useEffect(() => {
    loadChartData();
  }, []);

  const loadChartData = async () => {
    try {
      const [performance, allocation] = await Promise.all([
        portfolioService.getPerformanceHistory(30),
        portfolioService.getPortfolioAllocation(),
      ]);

      setPerformanceData(performance);
      setAllocationData(allocation);
    } catch (error) {
      console.error('Failed to load chart data:', error);
    }
  };

  // Chart configuration
  const chartData = {
    labels: performanceData.map(point => {
      const date = new Date(point.timestamp);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        label: 'Portfolio Value ($)',
        data: performanceData.map(point => point.value),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
  };

  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value: any) {
            return '$' + value.toLocaleString();
          }
        }
      },
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Portfolio Performance (30 Days)',
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
          }
        }
      }
    },
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const getRiskColor = (score: number) => {
    if (score > 70) return 'error';
    if (score > 40) return 'warning';
    return 'success';
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Portfolio Overview Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <AccountBalance color="primary" sx={{ mr: 2 }} />
                <div>
                  <Typography color="textSecondary" gutterBottom>
                    Total Portfolio Value
                  </Typography>
                  <Typography variant="h5">
                    {formatCurrency(portfolioData?.total_value || 0)}
                  </Typography>
                </div>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="success" sx={{ mr: 2 }} />
                <div>
                  <Typography color="textSecondary" gutterBottom>
                    Active Trades
                  </Typography>
                  <Typography variant="h5">
                    {portfolioData?.active_trades || 0}
                  </Typography>
                </div>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Psychology color="secondary" sx={{ mr: 2 }} />
                <div>
                  <Typography color="textSecondary" gutterBottom>
                    AI Performance
                  </Typography>
                  <Typography variant="h5" color="success.main">
                    +{portfolioData?.ai_performance || 0}%
                  </Typography>
                </div>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Security color="warning" sx={{ mr: 2 }} />
                <div>
                  <Typography color="textSecondary" gutterBottom>
                    Risk Score
                  </Typography>
                  <Typography variant="h5">
                    {portfolioData?.risk_score || 0}/100
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={portfolioData?.risk_score || 0}
                    color={getRiskColor(portfolioData?.risk_score || 0)}
                    sx={{ mt: 1 }}
                  />
                </div>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Portfolio Performance Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Portfolio Performance
              </Typography>
              <Box sx={{ height: 400, position: 'relative' }}>
                {performanceData.length > 0 ? (
                  <Line data={chartData} options={chartOptions} />
                ) : (
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '100%',
                    }}
                  >
                    <Typography color="textSecondary">
                      Loading chart data...
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* AI Insights Panel */}
        <Grid item xs={12} md={4}>
          <AIInsightsPanel insights={aiInsights} />
        </Grid>

        {/* Recent Trades Table */}
        <Grid item xs={12}>
          <RecentTrades trades={tradesData} onRefresh={onRefresh} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;