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
  Alert,
  Paper,
  Divider,
  Chip,
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Psychology,
  Send,
  TrendingUp,
  Lightbulb,
  ExpandMore,
  Analytics,
  AutoAwesome,
} from '@mui/icons-material';

import { AIInsightsProps, AIResponse } from '../../types';
import { aiService } from '../services/aiService';

const AIInsights: React.FC<AIInsightsProps> = ({
  aiInsights,
  portfolioData,
  onAskAI,
  onRefresh,
}) => {
  const [chatQuery, setChatQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{ query: string; response: AIResponse }[]>([]);
  const [loading, setLoading] = useState(false);
  const [marketPredictions, setMarketPredictions] = useState<any[]>([]);
  const [portfolioOptimization, setPortfolioOptimization] = useState<any[]>([]);
  const [aiPerformance, setAIPerformance] = useState<any>(null);

  useEffect(() => {
    loadAIData();
  }, []);

  const loadAIData = async () => {
    try {
      const [predictions, optimization, performance] = await Promise.all([
        aiService.getMarketPredictions('HTR'),
        aiService.getPortfolioOptimization(),
        aiService.getAIPerformance(),
      ]);

      setMarketPredictions(predictions);
      setPortfolioOptimization(optimization);
      setAIPerformance(performance);
    } catch (error) {
      console.error('Failed to load AI data:', error);
    }
  };

  const handleAskAI = async () => {
    if (!chatQuery.trim()) return;

    setLoading(true);
    try {
      const response = await onAskAI({
        question: chatQuery,
        context: `Portfolio Value: $${portfolioData?.total_value?.toLocaleString() || 'N/A'}`,
      });

      if (response.success && response.data) {
        setChatHistory(prev => [...prev, {
          query: chatQuery,
          response: response.data!
        }]);
        setChatQuery('');
      }
    } catch (error) {
      console.error('AI query failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = async (question: string) => {
    setChatQuery(question);
    // Auto-submit the quick question
    setTimeout(() => {
      setChatQuery('');
      setLoading(true);
      onAskAI({
        question,
        context: `Portfolio Value: $${portfolioData?.total_value?.toLocaleString() || 'N/A'}`,
      }).then((response) => {
        if (response.success && response.data) {
          setChatHistory(prev => [...prev, {
            query: question,
            response: response.data!
          }]);
        }
      }).finally(() => setLoading(false));
    }, 100);
  };

  const getInsightPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'error';
      case 'MEDIUM': return 'warning';
      case 'LOW': return 'info';
      default: return 'default';
    }
  };

  const getOptimizationColor = (type: string) => {
    switch (type) {
      case 'REBALANCE': return 'warning';
      case 'OPPORTUNITY': return 'success';
      case 'RISK_ALERT': return 'error';
      default: return 'info';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      month: 'short',
      day: 'numeric',
    });
  };

  const quickQuestions = [
    "How's my portfolio performing compared to the market?",
    "What are the biggest risks in my current positions?",
    "Should I buy more HTR at current price?",
    "When should I rebalance my portfolio?",
    "What trading opportunities do you see today?",
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* AI Chat Interface */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Psychology color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Ask IntelliTrade AI
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="Ask me anything about your portfolio, market trends, or trading strategies..."
                  variant="outlined"
                  value={chatQuery}
                  onChange={(e) => setChatQuery(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleAskAI();
                    }
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Button
                  variant="contained"
                  startIcon={loading ? <AutoAwesome /> : <Send />}
                  onClick={handleAskAI}
                  disabled={loading || !chatQuery.trim()}
                >
                  {loading ? 'Thinking...' : 'Ask AI'}
                </Button>

                {loading && <LinearProgress sx={{ width: '200px' }} />}
              </Box>

              {/* Quick Questions */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Quick questions:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {quickQuestions.map((question, index) => (
                    <Chip
                      key={index}
                      label={question}
                      variant="outlined"
                      size="small"
                      onClick={() => handleQuickQuestion(question)}
                      sx={{ cursor: 'pointer' }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Chat History */}
              {chatHistory.length > 0 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    AI Conversation
                  </Typography>
                  {chatHistory.map((chat, index) => (
                    <Box key={index} sx={{ mb: 3 }}>
                      <Paper sx={{ p: 2, bgcolor: 'primary.light', color: 'primary.contrastText', mb: 1 }}>
                        <Typography variant="body1">
                          <strong>You:</strong> {chat.query}
                        </Typography>
                      </Paper>

                      <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Psychology color="secondary" sx={{ mr: 1, fontSize: '1rem' }} />
                          <Typography variant="body2" color="textSecondary">
                            AI Response (Confidence: {(chat.response.confidence * 100).toFixed(0)}%)
                          </Typography>
                          <Typography variant="caption" color="textSecondary" sx={{ ml: 'auto' }}>
                            {formatTimestamp(chat.response.timestamp)}
                          </Typography>
                        </Box>

                        <Typography variant="body1" sx={{ mb: 2 }}>
                          {chat.response.answer}
                        </Typography>

                        {chat.response.recommendations && chat.response.recommendations.length > 0 && (
                          <Box>
                            <Typography variant="subtitle2" gutterBottom>
                              Recommendations:
                            </Typography>
                            {chat.response.recommendations.map((rec, recIndex) => (
                              <Alert key={recIndex} severity="info" sx={{ mb: 1 }}>
                                {rec}
                              </Alert>
                            ))}
                          </Box>
                        )}

                        {chat.response.sources && chat.response.sources.length > 0 && (
                          <Box sx={{ mt: 2 }}>
                            <Typography variant="caption" color="textSecondary">
                              Sources: {chat.response.sources.join(', ')}
                            </Typography>
                          </Box>
                        )}
                      </Paper>
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Market Predictions */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUp color="success" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Market Predictions
                </Typography>
              </Box>

              {marketPredictions.map((prediction, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    {prediction.symbol} Price Prediction ({prediction.timeframe})
                  </Typography>
                  <Typography variant="h5" color="success.main" gutterBottom>
                    ${prediction.predicted_price} ({prediction.change_percentage >= 0 ? '+' : ''}{prediction.change_percentage}%)
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    Confidence: {(prediction.confidence * 100).toFixed(0)}% • Current: ${prediction.current_price}
                  </Typography>

                  <Box sx={{ mt: 1 }}>
                    <Typography variant="caption" color="textSecondary">
                      Based on: {prediction.factors?.join(', ')}
                    </Typography>
                  </Box>

                  {index < marketPredictions.length - 1 && <Divider sx={{ mt: 2 }} />}
                </Box>
              ))}

              {/* AI Performance Metrics */}
              {aiPerformance && (
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1">AI Model Performance</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="textSecondary">Accuracy</Typography>
                        <Typography variant="h6">{(aiPerformance.accuracy * 100).toFixed(1)}%</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="textSecondary">Precision</Typography>
                        <Typography variant="h6">{(aiPerformance.precision * 100).toFixed(1)}%</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="textSecondary">Predictions</Typography>
                        <Typography variant="h6">{aiPerformance.total_predictions?.toLocaleString()}</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="body2" color="textSecondary">Correct</Typography>
                        <Typography variant="h6">{aiPerformance.correct_predictions?.toLocaleString()}</Typography>
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Portfolio Optimization */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Lightbulb color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Portfolio Optimization
                </Typography>
              </Box>

              {portfolioOptimization.map((optimization, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Alert 
                    severity={getOptimizationColor(optimization.type)}
                    icon={<Analytics />}
                  >
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {optimization.title}
                        </Typography>
                        <Chip
                          label={`${(optimization.confidence * 100).toFixed(0)}%`}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </Box>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {optimization.description}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Expected: {optimization.expected_benefit} • Priority: {optimization.priority}
                      </Typography>
                    </Box>
                  </Alert>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* AI Insights Summary */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent AI Insights
              </Typography>

              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Type</TableCell>
                      <TableCell>Title</TableCell>
                      <TableCell>Message</TableCell>
                      <TableCell>Confidence</TableCell>
                      <TableCell>Priority</TableCell>
                      <TableCell>Time</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {aiInsights.length > 0 ? (
                      aiInsights.map((insight) => (
                        <TableRow key={insight.id} hover>
                          <TableCell>
                            <Chip
                              label={insight.type}
                              size="small"
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {insight.title}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {insight.message}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <LinearProgress
                                variant="determinate"
                                value={insight.confidence * 100}
                                sx={{ width: 50, mr: 1 }}
                              />
                              {(insight.confidence * 100).toFixed(0)}%
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={insight.priority}
                              color={getInsightPriorityColor(insight.priority)}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            {formatTimestamp(insight.timestamp)}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} align="center">
                          <Typography color="textSecondary">
                            No AI insights available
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
    </Container>
  );
};

export default AIInsights;