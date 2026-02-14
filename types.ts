
export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  listId: string;
  dueDate: string; // ISO string or YYYY-MM-DD
  tags: string[];
  subtasks: Subtask[];
  completed: boolean;
}

export interface ExternalEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  source: 'Google' | 'Outlook';
  color: string;
}

export interface List {
  id: string;
  name: string;
  color: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface StickyNote {
  id: string;
  title: string;
  content: string;
  color: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export type ViewType = 'Upcoming' | 'Today' | 'Calendar' | 'Sticky Wall' | 'Profile' | 'Settings' | string; // string is for dynamic list IDs
