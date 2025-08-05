import { apiClient } from '../api/client';
import type { Meeting } from '@/types/meetings';

export const meetingService = {
  async getMeetings(): Promise<Meeting[]> {
    const response = await apiClient.get('/meetings');
    return response.data;
  },
  
  async createMeeting(meeting: Omit<Meeting, 'id'>): Promise<Meeting> {
    const response = await apiClient.post('/meetings', meeting);
    return response.data;
  }
}; 