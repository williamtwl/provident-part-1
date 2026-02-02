import { Client, Note } from '../types/entities';

/**
 * In-memory store for demo. Replace with real DB (e.g. PostgreSQL + TypeORM/Prisma)
 * and connection pooling, migrations, etc.
 */

const clients: Client[] = [
  { id: 'client-1', name: 'Acme Corp' },
  { id: 'client-2', name: 'Globex Inc' },
  { id: 'client-3', name: 'Initech Ltd' },
];

const notes: Note[] = [
  {
    id: 'note-1',
    clientId: 'client-1',
    authorId: 'advisor-1',
    content: 'Initial discovery call completed. Risk tolerance: moderate.',
    createdAt: new Date('2025-01-15T10:00:00Z'),
  },
  {
    id: 'note-2',
    clientId: 'client-1',
    authorId: 'advisor-2',
    content: 'Follow-up: sent portfolio proposal.',
    createdAt: new Date('2025-01-20T14:30:00Z'),
  },
];

/**
 * Mock: which advisor is assigned to which client.
 * In production: load from DB (e.g. advisor_client_assignments table) or from auth/permission service.
 */
export const advisorClientAssignments: Record<string, string[]> = {
  'advisor-1': ['client-1', 'client-2'],
  'advisor-2': ['client-1', 'client-3'],
};

export const clientStore = clients;
export const noteStore = notes;

export function getNextNoteId(): string {
  const max = noteStore.reduce((acc, n) => {
    const num = parseInt(n.id.replace(/\D/g, ''), 10) || 0;
    return Math.max(acc, num);
  }, 0);
  return `note-${max + 1}`;
}
