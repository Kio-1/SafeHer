
export enum SOSState {
  IDLE = 'IDLE',
  COUNTDOWN = 'COUNTDOWN',
  ACTIVE = 'ACTIVE',
  CANCELLED = 'CANCELLED'
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  initials: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'alert' | 'success';
}

export interface User {
  name: string;
  phone: string;
  emergencyId: string;
  isLoggedIn: boolean;
}
