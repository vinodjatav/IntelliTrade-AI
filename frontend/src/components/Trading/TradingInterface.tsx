// components/Trading/TradingInterface.tsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { TrendingUp, ShowChart, Security } from '@mui/icons-material';

import { TradingProps, TradeFormData, Position, TradingStrategy, MarketData } from '../../types';
import tradingService from '../services/tradingService';

const TradingInterface: React.FC<TradingProps> = ({
  portfolioData,
  tradesData,
  onExecuteTrade,
  onRefresh,
}) => {
  const [tradeForm, setTradeForm] = useState<TradeFormData>({
    strategy: 'momentum',
    position_size: 1000,
    risk_level: 'medium',
    pair: 'HTR/USDT',
    type: 'BUY',
  });
  const [positions, setPositions] = useState<Position[]>([]);
  const [strategies, setStrategies] = useState<TradingStrategy[]>([]);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);

  useEffect(() => {
    loadTradingData();
  }, []);

  const loadTradingData = async () => {
    try {
      const [positionsData, strategiesData, market] = await Promise.all([
        tradingService.getPositions(),
        tradingService.getStrategies(),
        tradingService.getMarketData('HTR/USDT'),
      ]);

      setPositions(positionsData);
      setStrategies(strategiesData);
      setMarketData(market);
    } catch (error) {
      console.error('Failed to load trading data:', error);
    }
  };

  const handleFormChange = (field: keyof TradeFormData, value: any) => {
    setTradeForm(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleExecuteTrade = async () => {
    setLoading(true);
    try {
      const result = await onExecuteTrade(tradeForm);
      if (result.success) {
        setConfirmDialog(false);
        await Promise.all([loadTradingData(), onRefresh()]);
      }
    } catch (error) {
      console.error('Trade execution failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClosePosition = async (positionId: string) => {
    try {
      await tradingService.closePosition(positionId);
      await loadTradingData();
    } catch (error) {
      console.error('Failed to close position:', error);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };

  const getSelectedStrategy = () => {
    return strategies.find(s => s.id === tradeForm.strategy);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Trading Form */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUp color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  AI Trading Strategies
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <FormControl fullWidth>
                  <InputLabel>Strategy</InputLabel>
                  <Select
                    value={tradeForm.strategy}
                    label="Strategy"
                    onChange={(e) => handleFormChange('strategy', e.target.value)}
                  >
                    {strategies.map((strategy) => (
                      <MenuItem key={strategy.id} value={strategy.id}>
                        {strategy.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {getSelectedStrategy() && (
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                      {getSelectedStrategy()?.description}
                    </Typography>
                    <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                      <Chip 
                        label={`Risk: ${getSelectedStrategy()?.risk_level}`}
                        size="small"
                        color={getSelectedStrategy()?.risk_level === 'high' ? 'error' : 'default'}
                      />
                      <Chip 
                        label={`Expected: ${getSelectedStrategy()?.expected_return}%`}
                        size="small"
                        color="success"
                      />
                      <Chip 
                        label={`AI: ${(getSelectedStrategy()?.ai_confidence || 0 * 100).toFixed(0)}%`}
                        size="small"
                        color="primary"
                      />
                    </Box>
                  </Box>
                )}
              </Box>

              <Box sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  label="Position Size"
                  type="number"
                  value={tradeForm.position_size}
                  onChange={(e) => handleFormChange('position_size', Number(e.target.value))}
                  InputProps={{
                    endAdornment: 'HTR',
                  }}
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <FormControl fullWidth>
                  <InputLabel>Risk Level</InputLabel>
                  <Select
                    value={tradeForm.risk_level}
                    label="Risk Level"
                    onChange={(e) => handleFormChange('risk_level', e.target.value)}
                  >
                    <MenuItem value="low">Low Risk</MenuItem>
                    <MenuItem value="medium">Medium Risk</MenuItem>
                    <MenuItem value="high">High Risk</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={() => setConfirmDialog(true)}
                disabled={loading}
              >
                Execute AI Trade
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Market Analysis */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ShowChart color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Market Analysis
                </Typography>
              </Box>

              {marketData && (
                <Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      {marketData.symbol}
                    </Typography>
                    <Typography variant="h4" color={marketData.change_percentage_24h >= 0 ? 'success.main' : 'error.main'}>
                      {formatCurrency(marketData.price)}
                      <Typography component="span" variant="h6" sx={{ ml: 1 }}>
                        ({formatPercentage(marketData.change_percentage_24h)})
                      </Typography>
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      AI Recommendation
                    </Typography>
                    <Chip 
                      label="STRONG BUY" 
                      color="success" 
                      sx={{ mr: 1 }}
                    />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Confidence: 89% • Expected gain: 12-18%
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Risk Assessment
                    </Typography>
                    <LinearProgress variant="determinate" value={32} color="success" sx={{ mt: 1 }} />
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Low risk • Volatility: 15%
                    </Typography>
                  </Box>

                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      24h Volume: {formatCurrency(marketData.volume_24h)}
                    </Typography>
                    {marketData.market_cap && (
                      <Typography variant="body2" color="textSecondary">
                        Market Cap: {formatCurrency(marketData.market_cap)}
                      </Typography>
                    )}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Active Positions */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Active Trading Positions
                </Typography>
              </Box>

              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Position</TableCell>
                      <TableCell>Size</TableCell>
                      <TableCell>Entry Price</TableCell>
                      <TableCell>Current Price</TableCell>
                      <TableCell>P&L</TableCell>
                      <TableCell>AI Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {positions.length > 0 ? (
                      positions.map((position) => (
                        <TableRow key={position.id}>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" fontWeight="bold">
                                {position.symbol} {position.type}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                {new Date(position.created_at).toLocaleDateString()}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>{position.size.toLocaleString()}</TableCell>
                          <TableCell>{formatCurrency(position.entry_price)}</TableCell>
                          <TableCell>{formatCurrency(position.current_price)}</TableCell>
                          <TableCell>
                            <Box>
                              <Typography 
                                color={position.profit_loss >= 0 ? 'success.main' : 'error.main'}
                                fontWeight="bold"
                              >
                                {formatCurrency(position.profit_loss)}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                ({formatPercentage(position.profit_loss_percentage)})
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={position.ai_status} 
                              color="primary" 
                              size="small" 
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleClosePosition(position.id)}
                            >
                              Close Position
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} align="center">
                          <Typography color="textSecondary">
                            No active positions
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
        <DialogTitle>Confirm Trade Execution</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Are you sure you want to execute this trade?
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2"><strong>Strategy:</strong> {getSelectedStrategy()?.name}</Typography>
            <Typography variant="body2"><strong>Position Size:</strong> {tradeForm.position_size} HTR</Typography>
            <Typography variant="body2"><strong>Risk Level:</strong> {tradeForm.risk_level}</Typography>
            <Typography variant="body2"><strong>Pair:</strong> {tradeForm.pair}</Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>Cancel</Button>
          <Button onClick={handleExecuteTrade} variant="contained" disabled={loading}>
            {loading ? 'Executing...' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TradingInterface;