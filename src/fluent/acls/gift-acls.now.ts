import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { gift_admin, gift_user, gift_viewer } from '../roles/gift-roles.now.ts'

// ACL 1: Gift Admin - Full access to gift registry table
export const giftAdminFullAccess = Acl({
  $id: Now.ID['gift_acl_01'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'read',
  roles: [gift_admin],
  active: true,
  admin_overrides: true,
})

export const giftAdminWrite = Acl({
  $id: Now.ID['gift_acl_02'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry', 
  operation: 'write',
  roles: [gift_admin],
  active: true,
  admin_overrides: true,
})

export const giftAdminCreate = Acl({
  $id: Now.ID['gift_acl_03'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'create', 
  roles: [gift_admin],
  active: true,
  admin_overrides: true,
})

export const giftAdminDelete = Acl({
  $id: Now.ID['gift_acl_04'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'delete',
  roles: [gift_admin],
  active: true,
  admin_overrides: true,
})

// ACL 2: Gift User - Can create and read own records
export const giftUserCreate = Acl({
  $id: Now.ID['gift_acl_05'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'create',
  roles: [gift_user],
  active: true,
  admin_overrides: true,
})

export const giftUserReadOwn = Acl({
  $id: Now.ID['gift_acl_06'], 
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'read',
  roles: [gift_user],
  condition: 'x_1803899_gift_reg_employee_name=javascript:gs.getUserID()',
  active: true,
  admin_overrides: true,
})

export const giftUserUpdateOwn = Acl({
  $id: Now.ID['gift_acl_07'],
  type: 'record', 
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'write',
  roles: [gift_user],
  condition: 'x_1803899_gift_reg_employee_name=javascript:gs.getUserID()^state!=3',
  active: true,
  admin_overrides: true,
})

// ACL 3: Gift Viewer - Read-only access for dashboard/reports
export const giftViewerRead = Acl({
  $id: Now.ID['gift_acl_08'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  operation: 'read',
  roles: [gift_viewer],
  active: true,
  admin_overrides: true,
})

// ACL 4: Restrict sensitive field access to admins only
export const giftApproverCommentsAdmin = Acl({
  $id: Now.ID['gift_acl_09'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry',
  field: 'x_1803899_gift_reg_approver_comments',
  operation: 'write',
  roles: [gift_admin],
  active: true,
  admin_overrides: true,
})

export const giftApprovalStatusAdmin = Acl({
  $id: Now.ID['gift_acl_10'],
  type: 'record',
  table: 'x_1803899_gift_reg_gift_registry', 
  field: 'x_1803899_gift_reg_approval_status',
  operation: 'write',
  roles: [gift_admin],
  active: true,
  admin_overrides: true,
})