import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

/**
 * Determines if a gift requires manager approval based on value threshold
 */
export function checkApprovalRequirement(current, previous) {
  const estimatedValue = parseFloat(current.getValue('x_1803899_gift_reg_estimated_value_inr') || '0');
  const threshold = 5000; // INR 5000 threshold
  
  if (estimatedValue > threshold) {
    current.setValue('x_1803899_gift_reg_requires_approval', 'true');
    current.setValue('x_1803899_gift_reg_approval_status', 'pending');
    gs.addInfoMessage(`Gift value exceeds INR ${threshold}. Manager approval required.`);
  } else {
    current.setValue('x_1803899_gift_reg_requires_approval', 'false');
    current.setValue('x_1803899_gift_reg_approval_status', 'approved');
    current.setValue('x_1803899_gift_reg_final_disposition', 'gift_with_employee');
    gs.addInfoMessage(`Gift value is within threshold. No approval required.`);
  }
}

/**
 * Auto-populate employee information from current user
 */
export function autoPopulateEmployeeInfo(current, previous) {
  const currentUser = gs.getUserID();
  const userRecord = new GlideRecord('sys_user');
  
  if (userRecord.get(currentUser)) {
    current.setValue('x_1803899_gift_reg_employee_name', currentUser);
    current.setValue('x_1803899_gift_reg_employee_phone', userRecord.getValue('phone'));
    
    // Set submission date
    current.setValue('x_1803899_gift_reg_submission_date', new GlideDateTime().getDisplayValue());
  }
}

/**
 * Process approval decision and set final disposition
 */
export function processApprovalDecision(current, previous) {
  const approvalStatus = current.getValue('x_1803899_gift_reg_approval_status');
  const requiresApproval = current.getValue('x_1803899_gift_reg_requires_approval') === 'true';
  
  if (requiresApproval && approvalStatus === 'approved') {
    current.setValue('x_1803899_gift_reg_final_disposition', 'gift_with_employee');
    current.setValue('x_1803899_gift_reg_approval_date', new GlideDateTime().getDisplayValue());
    
    // Add work notes
    current.work_notes = 'Request approved by manager. Employee can keep the gift as it is within threshold value.';
    
    gs.addInfoMessage('Gift registration approved. Employee may keep the gift.');
    
  } else if (requiresApproval && approvalStatus === 'rejected') {
    current.setValue('x_1803899_gift_reg_final_disposition', 'gift_with_admin');
    current.setValue('x_1803899_gift_reg_approval_date', new GlideDateTime().getDisplayValue());
    
    // Add work notes
    current.work_notes = 'Request rejected by manager. Employee must hand over the gift to the Admin team as it exceeds threshold value.';
    
    gs.addInfoMessage('Gift registration rejected. Gift must be handed over to Admin team.');
  }
}

/**
 * Send notifications for gift registrations
 */
export function sendGiftNotifications(current, previous) {
  const approvalStatus = current.getValue('x_1803899_gift_reg_approval_status');
  const requiresApproval = current.getValue('x_1803899_gift_reg_requires_approval') === 'true';
  const giftValue = current.getValue('x_1803899_gift_reg_estimated_value_inr');
  const employeeName = current.getDisplayValue('x_1803899_gift_reg_employee_name');
  const giftFrom = current.getValue('x_1803899_gift_reg_gift_received_from');
  
  // Always notify Gift Admin team on new submissions
  if (current.isNewRecord()) {
    sendNotificationToAdmins(current, 'New Gift Registration Submitted', 
      `Employee ${employeeName} has registered a gift from ${giftFrom} valued at INR ${giftValue}.`);
  }
  
  // Notify manager if approval required
  if (requiresApproval && approvalStatus === 'pending') {
    sendNotificationToManager(current, 'Gift Approval Required', 
      `Gift registration from ${employeeName} requires your approval. Value: INR ${giftValue}.`);
  }
  
  // Notify all parties on closure
  if (current.state == '3' && previous.state != '3') { // Closed
    const finalDisposition = current.getDisplayValue('x_1803899_gift_reg_final_disposition');
    const message = `Gift registration has been closed. Final status: ${finalDisposition}`;
    
    sendNotificationToAdmins(current, 'Gift Registration Closed', message);
    sendNotificationToEmployee(current, 'Gift Registration Closed', message);
    
    if (requiresApproval) {
      sendNotificationToManager(current, 'Gift Registration Closed', message);
    }
  }
}

function sendNotificationToAdmins(record, subject, message) {
  const notification = new GlideRecord('sysevent');
  notification.initialize();
  notification.setValue('name', 'gift.admin.notification');
  notification.setValue('parm1', record.getUniqueValue());
  notification.setValue('parm2', subject);
  notification.setValue('description', message);
  notification.insert();
}

function sendNotificationToManager(record, subject, message) {
  const employeeId = record.getValue('x_1803899_gift_reg_employee_name');
  const userRecord = new GlideRecord('sys_user');
  
  if (userRecord.get(employeeId)) {
    const managerId = userRecord.getValue('manager');
    
    if (managerId) {
      const notification = new GlideRecord('sysevent');
      notification.initialize();
      notification.setValue('name', 'gift.manager.notification');
      notification.setValue('parm1', record.getUniqueValue());
      notification.setValue('parm2', managerId);
      notification.setValue('description', message);
      notification.insert();
    }
  }
}

function sendNotificationToEmployee(record, subject, message) {
  const employeeId = record.getValue('x_1803899_gift_reg_employee_name');
  
  const notification = new GlideRecord('sysevent');
  notification.initialize();
  notification.setValue('name', 'gift.employee.notification');
  notification.setValue('parm1', record.getUniqueValue());
  notification.setValue('parm2', employeeId);
  notification.setValue('description', message);
  notification.insert();
}