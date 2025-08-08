// services/securityService.ts
import { APIResponse, SecurityAlert } from '../../types';
import { apiService } from './apiService';

class SecurityService {
  // Get security alerts
  async getSecurityAlerts(): Promise<SecurityAlert[]> {
    const response = await apiService.get<SecurityAlert[]>('/api/security/alerts');

    if (!response.success || !response.data) {
      // Return mock security alerts
      return [
        {
          id: 'ALERT001',
          type: 'HIGH_RISK',
          address: 'HTR_ABC123...89',
          risk_score: 87,
          description: 'Unusual transaction pattern detected',
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          acknowledged: false,
          activity_type: 'Unusual patterns',
          last_seen: '2 minutes ago',
          status: 'BLOCKED',
        },
        {
          id: 'ALERT002',
          type: 'MEDIUM_RISK',
          address: 'HTR_XYZ789...45',
          risk_score: 64,
          description: 'High frequency trading detected',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          acknowledged: false,
          activity_type: 'High frequency',
          last_seen: '15 minutes ago',
          status: 'MONITORING',
        },
        {
          id: 'ALERT003',
          type: 'INFO',
          address: 'HTR_DEF456...12',
          risk_score: 25,
          description: 'New address added to monitoring list',
          timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          acknowledged: true,
          activity_type: 'New address',
          last_seen: '45 minutes ago',
          status: 'APPROVED',
        },
      ];
    }

    return response.data;
  }

  // Acknowledge an alert
  async acknowledgeAlert(alertId: string): Promise<APIResponse<any>> {
    return await apiService.put(`/api/security/alerts/${alertId}/acknowledge`, {
      acknowledged: true,
      timestamp: new Date().toISOString(),
    });
  }

  // Get security status
  async getSecurityStatus(): Promise<{ status: string; threats_detected: number; systems_operational: number }> {
    const response = await apiService.get<any>('/api/security/status');

    if (!response.success || !response.data) {
      return {
        status: 'SECURE',
        threats_detected: 0,
        systems_operational: 5,
      };
    }

    return response.data;
  }

  // Get risk analysis for addresses
  async getRiskAnalysis(): Promise<any[]> {
    const response = await apiService.get<any[]>('/api/security/risk-analysis');

    if (!response.success || !response.data) {
      return [
        {
          address: 'HTR_ABC123...89',
          risk_score: 87,
          activity_type: 'Unusual patterns',
          last_seen: '2 minutes ago',
          status: 'BLOCKED',
          transactions_count: 156,
          first_seen: '2 days ago',
        },
        {
          address: 'HTR_XYZ789...45',
          risk_score: 64,
          activity_type: 'High frequency',
          last_seen: '15 minutes ago',
          status: 'MONITORING',
          transactions_count: 892,
          first_seen: '1 week ago',
        },
      ];
    }

    return response.data;
  }

  // Report suspicious activity
  async reportSuspiciousActivity(data: {
    address: string;
    description: string;
    evidence?: string;
  }): Promise<APIResponse<any>> {
    return await apiService.post('/api/security/report', {
      ...data,
      timestamp: new Date().toISOString(),
      reporter: 'user', // In real app, this would be the authenticated user
    });
  }
}

export const securityService = new SecurityService();
export default securityService;