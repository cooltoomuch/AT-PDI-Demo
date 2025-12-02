import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DecimalColumn, ChoiceColumn, DateTimeColumn, BooleanColumn } from '@servicenow/sdk/core'

// Gift Registry table - extends sc_request for Service Catalog integration
export const x_1803899_gift_reg_gift_registry = Table({
  name: 'x_1803899_gift_reg_gift_registry',
  label: 'Gift Registry',
  extends: 'sc_request',
  schema: {
    // Employee Information (Auto-populated)
    x_1803899_gift_reg_employee_name: ReferenceColumn({
      label: 'Employee Name',
      referenceTable: 'sys_user',
      mandatory: true,
    }),
    x_1803899_gift_reg_employee_phone: StringColumn({
      label: 'Employee Phone',
      maxLength: 20,
    }),
    
    // Gift Details
    x_1803899_gift_reg_gift_received_from: StringColumn({
      label: 'Gift Received From',
      maxLength: 150,
      mandatory: true,
    }),
    x_1803899_gift_reg_estimated_value_inr: DecimalColumn({
      label: 'Estimated Value (INR)',
      mandatory: true,
    }),
    
    // Approval and Processing
    x_1803899_gift_reg_approval_status: ChoiceColumn({
      label: 'Approval Status',
      choices: {
        pending: { label: 'Pending', sequence: 0 },
        approved: { label: 'Approved', sequence: 1 },
        rejected: { label: 'Rejected', sequence: 2 },
      },
      default: 'pending',
    }),
    x_1803899_gift_reg_requires_approval: BooleanColumn({
      label: 'Requires Manager Approval',
      default: 'false',
    }),
    
    // Final Disposition
    x_1803899_gift_reg_final_disposition: ChoiceColumn({
      label: 'Final Disposition',
      choices: {
        gift_with_employee: { label: 'Gift with Employee', sequence: 0 },
        gift_with_admin: { label: 'Gift with Admin', sequence: 1 },
        pending_decision: { label: 'Pending Decision', sequence: 2 },
      },
      default: 'pending_decision',
    }),
    
    // Audit Trail
    x_1803899_gift_reg_submission_date: DateTimeColumn({
      label: 'Submission Date',
      default: 'javascript:new GlideDateTime().getDisplayValue()',
      read_only: true,
    }),
    x_1803899_gift_reg_approval_date: DateTimeColumn({
      label: 'Approval Date',
      read_only: true,
    }),
    x_1803899_gift_reg_approver_comments: StringColumn({
      label: 'Approver Comments',
      maxLength: 1000,
    }),
  },
  
  // Table Configuration
  display: 'x_1803899_gift_reg_gift_received_from',
  extensible: false,
  audit: true, // Enable auditing for compliance
  allow_web_service_access: true, // Enable for Table API access
  accessible_from: 'public',
  caller_access: 'tracking',
  actions: ['create', 'read', 'update', 'delete'],
})