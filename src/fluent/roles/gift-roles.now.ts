import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Gift User Role - Can submit and view own requests
export const gift_user = Role({
  name: 'x_1803899_gift_reg.user',
  description: 'Can submit gift registrations and view own requests',
  grantable: true,
  can_delegate: false,
})

// Gift Viewer Role - Can view dashboard and reports only
export const gift_viewer = Role({
  name: 'x_1803899_gift_reg.viewer', 
  description: 'Can view gift compliance dashboard and reports only',
  grantable: true,
  can_delegate: false,
  contains_roles: [gift_user], // Viewers can also submit gifts
})

// Gift Admin Role - Full access to app data and configuration
export const gift_admin = Role({
  name: 'x_1803899_gift_reg.admin',
  description: 'Full access to gift registry data, backend, and configuration',
  grantable: true,
  can_delegate: true,
  contains_roles: [gift_viewer, gift_user], // Admins have all permissions
  scoped_admin: true, // This is an Application Administrator role
})