import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { checkApprovalRequirement, autoPopulateEmployeeInfo, processApprovalDecision, sendGiftNotifications } from '../../server/gift-business-logic.js'

// Business Rule 1: Auto-populate employee info and check approval requirement on insert
export const giftRegistrationOnInsert = BusinessRule({
  $id: Now.ID['gift_br_01'],
  name: 'Gift Registration - On Insert',
  table: 'x_1803899_gift_reg_gift_registry',
  when: 'before',
  action: ['insert'],
  script: (current, previous) => {
    autoPopulateEmployeeInfo(current, previous);
    checkApprovalRequirement(current, previous);
  },
  order: 100,
  active: true,
})

// Business Rule 2: Handle value changes that might affect approval requirement
export const giftValueChangeHandler = BusinessRule({
  $id: Now.ID['gift_br_02'], 
  name: 'Gift Registration - Value Change Handler',
  table: 'x_1803899_gift_reg_gift_registry',
  when: 'before',
  action: ['update'],
  condition: 'current.x_1803899_gift_reg_estimated_value_inr.changes()',
  script: checkApprovalRequirement,
  order: 100,
  active: true,
})

// Business Rule 3: Process approval decisions
export const giftApprovalProcessor = BusinessRule({
  $id: Now.ID['gift_br_03'],
  name: 'Gift Registration - Approval Processor', 
  table: 'x_1803899_gift_reg_gift_registry',
  when: 'before',
  action: ['update'],
  condition: 'current.x_1803899_gift_reg_approval_status.changes()',
  script: processApprovalDecision,
  order: 200,
  active: true,
})

// Business Rule 4: Send notifications
export const giftNotificationHandler = BusinessRule({
  $id: Now.ID['gift_br_04'],
  name: 'Gift Registration - Notification Handler',
  table: 'x_1803899_gift_reg_gift_registry', 
  when: 'after',
  action: ['insert', 'update'],
  script: sendGiftNotifications,
  order: 300,
  active: true,
})