// components/Dashboard/AIInsightsPanel.tsx
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  Chip,
  Divider,
} from '@mui/material';
import { Psychology, TrendingUp, Warning, Info } from '@mui/icons-material';
import { AIInsight } from '../../types';

interface AIInsightsPanelProps {
  insights: AIInsight[];
}

const AIInsightsPanel: React.FC<AIInsightsPanelProps> = ({ insights }) => {
  const getInsightSeverity = (type: string, priority: string) => {
    if (type === 'ALERT' || priority === 'HIGH') return 'error';
    if (type === 'RECOMMENDATION') return 'success';
    if (type === 'PREDICTION') return 'info';
    return 'warning';
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'RECOMMENDATION':
        return <TrendingUp />;
      case 'PREDICTION':
        return <Psychology />;
      case 'ALERT':
        return <Warning />;
      default:
        return <Info />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const now = new Date();
    const insightTime = new Date(timestamp);
    const diffMs = now.getTime() - insightTime.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Psychology color="secondary" sx={{ mr: 1 }} />
          <Typography variant="h6">
            AI Insights
          </Typography>
        </Box>

        {insights.length > 0 ? (
          <Box>
            {insights.slice(0, 5).map((insight, index) => (
              <Box key={insight.id}>
                <Alert 
                  severity={getInsightSeverity(insight.type, insight.priority)}
                  icon={getInsightIcon(insight.type)}
                  sx={{ mb: 2 }}
                >
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {insight.title}
                      </Typography>
                      <Chip 
                        label={`${(insight.confidence * 100).toFixed(0)}%`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                    <Typography variant="body2">
                      {insight.message}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                      {formatTimestamp(insight.timestamp)}
                    </Typography>
                  </Box>
                </Alert>
                {index < insights.slice(0, 5).length - 1 && <Divider sx={{ my: 1 }} />}
              </Box>
            ))}
          </Box>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="textSecondary">
              No AI insights available
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AIInsightsPanel;