import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import dashboardPage from '../../client/index.html';

export const giftComplianceDashboard = UiPage({
  $id: Now.ID['gift_dashboard_page'], 
  endpoint: 'x_1803899_gift_reg_dashboard.do',
  description: 'Gift Compliance Dashboard for tracking gift registrations and audit compliance',
  category: 'general',
  html: dashboardPage,
  direct: true
})