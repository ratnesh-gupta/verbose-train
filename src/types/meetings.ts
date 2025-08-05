import type { User } from './user';

export interface Meeting {
  id: string;
  title: string;
  date: Date;
  duration: number;
  attendees: User[];
  status: 'scheduled' | 'in-progress' | 'completed';
  type: 'video' | 'audio' | 'in-person';
}
