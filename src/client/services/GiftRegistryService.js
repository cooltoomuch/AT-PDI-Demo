export class GiftRegistryService {
  constructor() {
    this.tableName = "x_1803899_gift_reg_gift_registry";
  }

  // Get all gift registrations with filtering
  async list(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters);
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_fields', 'sys_id,x_1803899_gift_reg_employee_name,x_1803899_gift_reg_gift_received_from,x_1803899_gift_reg_estimated_value_inr,x_1803899_gift_reg_approval_status,x_1803899_gift_reg_final_disposition,x_1803899_gift_reg_submission_date,x_1803899_gift_reg_requires_approval');
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch gift registrations');
      }
      
      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching gift registrations:', error);
      throw error;
    }
  }

  // Get dashboard statistics
  async getDashboardStats() {
    try {
      const allGifts = await this.list();
      
      const stats = {
        totalGifts: allGifts.length,
        approvedGifts: 0,
        rejectedGifts: 0,
        giftsUnder5000: 0,
        giftsOver5000: 0,
        pendingApproval: 0,
      };

      allGifts.forEach(gift => {
        const approvalStatus = typeof gift.x_1803899_gift_reg_approval_status === 'object' 
          ? gift.x_1803899_gift_reg_approval_status.value 
          : gift.x_1803899_gift_reg_approval_status;
        
        const estimatedValue = parseFloat(
          typeof gift.x_1803899_gift_reg_estimated_value_inr === 'object' 
            ? gift.x_1803899_gift_reg_estimated_value_inr.display_value 
            : gift.x_1803899_gift_reg_estimated_value_inr
        ) || 0;

        // Count approval statuses
        if (approvalStatus === 'approved') stats.approvedGifts++;
        else if (approvalStatus === 'rejected') stats.rejectedGifts++;
        else if (approvalStatus === 'pending') stats.pendingApproval++;

        // Count by value threshold
        if (estimatedValue <= 5000) {
          stats.giftsUnder5000++;
        } else {
          stats.giftsOver5000++;
        }
      });

      return stats;
    } catch (error) {
      console.error('Error calculating dashboard stats:', error);
      throw error;
    }
  }

  // Update a gift registry record (for admins)
  async update(sysId, data) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to update gift registration');
      }

      return response.json();
    } catch (error) {
      console.error('Error updating gift registration:', error);
      throw error;
    }
  }

  // Create a new gift registration
  async create(data) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to create gift registration');
      }

      return response.json();
    } catch (error) {
      console.error('Error creating gift registration:', error);
      throw error;
    }
  }
}