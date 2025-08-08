// components/Security/FraudDetection.tsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
  Badge,
  Tooltip,
} from '@mui/material';
import {
  Security,
  Warning,
  CheckCircle,
  Block,
  Visibility,
  Report,
  Refresh,
} from '@mui/icons-material';

import { SecurityProps, SecurityAlert } from '../../types';
import securityService from '../services/securityService';

const FraudDetection: React.FC<SecurityProps> = ({
  securityAlerts,
  onRefresh,
  refreshing,
}) => {
  const [securityStatus, setSecurityStatus] = useState<any>(null);
  const [riskAnalysis, setRiskAnalysis] = useState<any[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null);
  const [reportDialog, setReportDialog] = useState(false);
  const [reportForm, setReportForm] = useState({
    address: '',
    description: '',
    evidence: '',
  });

  useEffect(() => {
    loadSecurityData();
  }, []);

  const loadSecurityData = async () => {
    try {
      const [status, analysis] = await Promise.all([
        securityService.getSecurityStatus(),
        securityService.getRiskAnalysis(),
      ]);

      setSecurityStatus(status);
      setRiskAnalysis(analysis);
    } catch (error) {
      console.error('Failed to load security data:', error);
    }
  };

  const handleAcknowledgeAlert = async (alertId: string) => {
    try {
      await securityService.acknowledgeAlert(alertId);
      await onRefresh();
    } catch (error) {
      console.error('Failed to acknowledge alert:', error);
    }
  };

  const handleReportSuspicious = async () => {
    try {
      await securityService.reportSuspiciousActivity(reportForm);
      setReportDialog(false);
      setReportForm({ address: '', description: '', evidence: '' });
      await onRefresh();
    } catch (error) {
      console.error('Failed to report suspicious activity:', error);
    }
  };

  const getAlertSeverity = (type: string) => {
    switch (type) {
      case 'HIGH_RISK':
        return 'error';
      case 'MEDIUM_RISK':
        return 'warning';
      case 'LOW_RISK':
        return 'info';
      default:
        return 'info';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'HIGH_RISK':
        return <Warning />;
      case 'MEDIUM_RISK':
        return <Warning />;
      default:
        return <CheckCircle />;
    }
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return 'error';
    if (score >= 60) return 'warning';
    if (score >= 40) return 'info';
    return 'success';
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const unacknowledgedAlerts = securityAlerts.filter(alert => !alert.acknowledged);
  const highRiskAlerts = securityAlerts.filter(alert => alert.type === 'HIGH_RISK');

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Security Status Overview */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Security Status
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center', mb: 2 }}>
                {securityStatus?.status === 'SECURE' ? (
                  <>
                    <Security sx={{ fontSize: 48, color: 'success.main' }} />
                    <Typography variant="h5" color="success.main" gutterBottom>
                      SECURE
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      All systems operational
                    </Typography>
                  </>
                ) : (
                  <>
                    <Warning sx={{ fontSize: 48, color: 'error.main' }} />
                    <Typography variant="h5" color="error.main" gutterBottom>
                      THREATS DETECTED
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {highRiskAlerts.length} high-risk threats active
                    </Typography>
                  </>
                )}
              </Box>

              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="textSecondary">
                  Systems Monitored: {securityStatus?.systems_operational || 5}/5
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Active Alerts: {unacknowledgedAlerts.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  High Risk: {highRiskAlerts.length}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                fullWidth
                sx={{ mt: 2 }}
                startIcon={<Report />}
                onClick={() => setReportDialog(true)}
              >
                Report Suspicious Activity
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Security Alerts */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  Recent Security Alerts
                </Typography>
                <Box>
                  <Badge badgeContent={unacknowledgedAlerts.length} color="error">
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Refresh />}
                      onClick={onRefresh}
                      disabled={refreshing}
                    >
                      Refresh
                    </Button>
                  </Badge>
                </Box>
              </Box>

              {securityAlerts.length > 0 ? (
                <Box>
                  {securityAlerts.slice(0, 5).map((alert) => (
                    <Box key={alert.id} sx={{ mb: 2 }}>
                      <Alert
                        severity={getAlertSeverity(alert.type)}
                        icon={getAlertIcon(alert.type)}
                        action={
                          <Box>
                            <Tooltip title="View Details">
                              <IconButton
                                size="small"
                                onClick={() => setSelectedAlert(alert)}
                              >
                                <Visibility />
                              </IconButton>
                            </Tooltip>
                            {!alert.acknowledged && (
                              <Button
                                size="small"
                                onClick={() => handleAcknowledgeAlert(alert.id)}
                              >
                                Acknowledge
                              </Button>
                            )}
                          </Box>
                        }
                      >
                        <Box>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {alert.type.replace('_', ' ')}: {alert.address}
                          </Typography>
                          <Typography variant="body2">
                            {alert.description}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {formatTimestamp(alert.timestamp)} • Risk Score: {alert.risk_score}/100
                          </Typography>
                        </Box>
                      </Alert>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <CheckCircle sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                  <Typography color="textSecondary">
                    No security alerts at this time
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Risk Analysis Dashboard */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Risk Analysis Dashboard
              </Typography>

              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Address</TableCell>
                      <TableCell>Risk Score</TableCell>
                      <TableCell>Activity Type</TableCell>
                      <TableCell>Transactions</TableCell>
                      <TableCell>First Seen</TableCell>
                      <TableCell>Last Seen</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {riskAnalysis.length > 0 ? (
                      riskAnalysis.map((item, index) => (
                        <TableRow key={index} hover>
                          <TableCell>
                            <Typography variant="body2" fontFamily="monospace">
                              {item.address}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={`${item.risk_score}/100`}
                              color={getRiskScoreColor(item.risk_score)}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>{item.activity_type}</TableCell>
                          <TableCell>{item.transactions_count?.toLocaleString() || 'N/A'}</TableCell>
                          <TableCell>{item.first_seen || 'N/A'}</TableCell>
                          <TableCell>{item.last_seen}</TableCell>
                          <TableCell>
                            <Chip
                              label={item.status}
                              color={
                                item.status === 'BLOCKED' ? 'error' :
                                item.status === 'MONITORING' ? 'warning' : 'success'
                              }
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Tooltip title="Block Address">
                              <IconButton size="small" color="error">
                                <Block />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="View Details">
                              <IconButton size="small">
                                <Visibility />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} align="center">
                          <Typography color="textSecondary">
                            No risk analysis data available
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

      {/* Alert Details Dialog */}
      {selectedAlert && (
        <Dialog
          open={!!selectedAlert}
          onClose={() => setSelectedAlert(null)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            Security Alert Details
          </DialogTitle>
          <DialogContent>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" gutterBottom>
                {selectedAlert.type.replace('_', ' ')} Alert
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Address:</strong> {selectedAlert.address}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Risk Score:</strong> {selectedAlert.risk_score}/100
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Description:</strong> {selectedAlert.description}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Activity Type:</strong> {selectedAlert.activity_type}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Status:</strong> {selectedAlert.status}
              </Typography>
              <Typography variant="body1">
                <strong>Detected:</strong> {formatTimestamp(selectedAlert.timestamp)}
              </Typography>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedAlert(null)}>Close</Button>
            {!selectedAlert.acknowledged && (
              <Button
                variant="contained"
                onClick={() => {
                  handleAcknowledgeAlert(selectedAlert.id);
                  setSelectedAlert(null);
                }}
              >
                Acknowledge
              </Button>
            )}
          </DialogActions>
        </Dialog>
      )}

      {/* Report Suspicious Activity Dialog */}
      <Dialog
        open={reportDialog}
        onClose={() => setReportDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Report Suspicious Activity</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Suspicious Address"
              value={reportForm.address}
              onChange={(e) => setReportForm(prev => ({
                ...prev,
                address: e.target.value
              }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description"
              value={reportForm.description}
              onChange={(e) => setReportForm(prev => ({
                ...prev,
                description: e.target.value
              }))}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Evidence (optional)"
              value={reportForm.evidence}
              onChange={(e) => setReportForm(prev => ({
                ...prev,
                evidence: e.target.value
              }))}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReportDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleReportSuspicious}
            disabled={!reportForm.address || !reportForm.description}
          >
            Submit Report
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default FraudDetection;