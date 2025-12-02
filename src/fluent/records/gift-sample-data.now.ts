import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample Gift Registration Records for Demo

export const giftRecord1 = Record({
  $id: Now.ID['gift_demo_01'],
  table: 'x_1803899_gift_reg_gift_registry',
  data: {
    x_1803899_gift_reg_gift_received_from: 'Tech Vendor Solutions Inc.',
    x_1803899_gift_reg_estimated_value_inr: 3000,
    x_1803899_gift_reg_approval_status: 'approved',
    x_1803899_gift_reg_final_disposition: 'gift_with_employee',
    x_1803899_gift_reg_requires_approval: false,
    short_description: 'Corporate branded laptop bag',
    state: '3', // Closed
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const giftRecord2 = Record({
  $id: Now.ID['gift_demo_02'],
  table: 'x_1803899_gift_reg_gift_registry',
  data: {
    x_1803899_gift_reg_gift_received_from: 'Premium Electronics Corp',
    x_1803899_gift_reg_estimated_value_inr: 8500,
    x_1803899_gift_reg_approval_status: 'pending',
    x_1803899_gift_reg_final_disposition: 'pending_decision',
    x_1803899_gift_reg_requires_approval: true,
    short_description: 'High-end wireless headphones',
    state: '2', // Work in Progress
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const giftRecord3 = Record({
  $id: Now.ID['gift_demo_03'],
  table: 'x_1803899_gift_reg_gift_registry',
  data: {
    x_1803899_gift_reg_gift_received_from: 'Global Consulting Partners',
    x_1803899_gift_reg_estimated_value_inr: 12000,
    x_1803899_gift_reg_approval_status: 'rejected',
    x_1803899_gift_reg_final_disposition: 'gift_with_admin',
    x_1803899_gift_reg_requires_approval: true,
    x_1803899_gift_reg_approver_comments: 'Exceeds company policy limits for vendor gifts',
    short_description: 'Premium watch',
    state: '3', // Closed
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const giftRecord4 = Record({
  $id: Now.ID['gift_demo_04'],
  table: 'x_1803899_gift_reg_gift_registry',
  data: {
    x_1803899_gift_reg_gift_received_from: 'Office Supplies Direct',
    x_1803899_gift_reg_estimated_value_inr: 1500,
    x_1803899_gift_reg_approval_status: 'approved',
    x_1803899_gift_reg_final_disposition: 'gift_with_employee',
    x_1803899_gift_reg_requires_approval: false,
    short_description: 'Corporate calendar and stationery set',
    state: '3', // Closed
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const giftRecord5 = Record({
  $id: Now.ID['gift_demo_05'],
  table: 'x_1803899_gift_reg_gift_registry',
  data: {
    x_1803899_gift_reg_gift_received_from: 'Software Solutions Ltd',
    x_1803899_gift_reg_estimated_value_inr: 6500,
    x_1803899_gift_reg_approval_status: 'approved',
    x_1803899_gift_reg_final_disposition: 'gift_with_employee',
    x_1803899_gift_reg_requires_approval: true,
    x_1803899_gift_reg_approver_comments: 'Approved as within acceptable limits for business relationship',
    short_description: 'Software conference tickets',
    state: '3', // Closed
  },
  $meta: {
    installMethod: 'demo'
  }
})