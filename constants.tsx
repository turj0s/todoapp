
import React from 'react';
import { List, Tag, Task, StickyNote } from './types';

export const COLORS = [
  '#f87171', // red
  '#fb923c', // orange
  '#fbbf24', // yellow
  '#4ade80', // green
  '#2dd4bf', // teal
  '#60a5fa', // blue
  '#818cf8', // indigo
  '#a78bfa', // purple
  '#f472b6'  // pink
];

// Helper to get today's date string
const getToday = () => new Date().toISOString().split('T')[0];
const getFutureDate = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const INITIAL_LISTS: List[] = [
  { id: 'personal', name: 'Personal', color: '#f87171' },
  { id: 'work', name: 'Work', color: '#2dd4bf' },
  { id: 'list-1', name: 'List 1', color: '#fbbf24' },
];

export const INITIAL_TAGS: Tag[] = [
  { id: 'tag-1', name: 'Tag 1', color: '#ccfbf1' },
  { id: 'tag-2', name: 'Tag 2', color: '#fee2e2' },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Research content ideas',
    description: 'Look for trending topics in the organic mind space.',
    listId: 'work',
    dueDate: getToday(),
    tags: ['tag-1'],
    subtasks: [],
    completed: false
  },
  {
    id: '2',
    title: 'Create a database of guest authors',
    description: '',
    listId: 'work',
    dueDate: getToday(),
    tags: [],
    subtasks: [],
    completed: false
  },
  {
    id: '3',
    title: "Renew driver's license",
    description: 'Go to the DMV and renew the license.',
    listId: 'personal',
    dueDate: getFutureDate(1),
    tags: ['tag-1'],
    subtasks: [{ id: 's1', title: 'Find old license', completed: true }],
    completed: false
  },
  {
    id: '4',
    title: 'Consult accountant',
    description: '',
    listId: 'list-1',
    dueDate: getFutureDate(3),
    tags: [],
    subtasks: [
      { id: 's2', title: 'Prepare documents', completed: false },
      { id: 's3', title: 'Schedule meeting', completed: false },
      { id: 's4', title: 'Discuss taxes', completed: false }
    ],
    completed: false
  },
  {
    id: '5',
    title: 'Print business card',
    description: '',
    listId: 'work',
    dueDate: getToday(),
    tags: [],
    subtasks: [],
    completed: false
  }
];

export const INITIAL_NOTES: StickyNote[] = [
  {
    id: 'n1',
    title: 'Social Media',
    content: '- Plan social content\n- Build content calendar\n- Plan promotion and distribution',
    color: '#fef08a'
  },
  {
    id: 'n2',
    title: 'Content Strategy',
    content: 'Would need time to get insights (goals, personals, budget, audits), but after, it would be good to focus on assembling my team (start with SEO specialist, then perhaps an email marketer?). Also need to brainstorm on tooling.',
    color: '#ccfbf1'
  },
  {
    id: 'n3',
    title: 'Email A/B Tests',
    content: '- Subject lines\n- Sender\n- CTA\n- Sending times',
    color: '#fee2e2'
  },
  {
    id: 'n4',
    title: 'Banner Ads',
    content: 'Notes from the workshop:\n- Sizing matters\n- Choose distinctive imagery\n- The landing page must match the display ad',
    color: '#ffedd5'
  }
];
