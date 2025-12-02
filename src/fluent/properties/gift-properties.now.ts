import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'
import { gift_admin } from '../roles/gift-roles.now.ts'

// Property 1: Gift value threshold for manager approval
export const giftValueThreshold = Property({
  $id: Now.ID['gift_prop_01'],
  name: 'x_1803899_gift_reg.value_threshold',
  type: 'integer',
  value: '5000',
  description: 'Gift value threshold in INR above which manager approval is required',
  roles: {
    read: [gift_admin],
    write: [gift_admin],
  }
})

// Property 2: Gift Admin notification email
export const giftAdminEmail = Property({
  $id: Now.ID['gift_prop_02'],
  name: 'x_1803899_gift_reg.admin_email',
  type: 'string',
  value: 'giftadmin@customer.com',
  description: 'Email address for Gift Admin team notifications',
  roles: {
    read: [gift_admin],
    write: [gift_admin],
  }
})

// Property 3: Enable audit logging
export const giftAuditEnabled = Property({
  $id: Now.ID['gift_prop_03'],
  name: 'x_1803899_gift_reg.audit_enabled',
  type: 'boolean',
  value: 'true',
  description: 'Enable comprehensive audit logging for gift registrations',
  roles: {
    read: [gift_admin],
    write: [gift_admin],
  }
})

// Property 4: Auto-close approved gifts
export const giftAutoClose = Property({
  $id: Now.ID['gift_prop_04'],
  name: 'x_1803899_gift_reg.auto_close_approved',
  type: 'boolean',
  value: 'true',
  description: 'Automatically close gift registrations after approval',
  roles: {
    read: [gift_admin],
    write: [gift_admin],
  }
})