import type { Client, Note } from '../types';

const API_BASE = '/api';

/**
 * In production: get authorId from auth context (e.g. React Context, Redux, or auth provider).
 */
function getAuthorId(): string {
  return 'advisor-1';
}

function headers(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'X-Author-Id': getAuthorId(),
  };
}

export async function fetchClients(): Promise<Client[]> {
  const res = await fetch(`${API_BASE}/clients`, { headers: headers() });
  if (!res.ok) throw new Error('Failed to fetch clients');
  return res.json();
}

export async function fetchNotes(clientId: string): Promise<Note[]> {
  const res = await fetch(`${API_BASE}/clients/${clientId}/notes`, {
    headers: headers(),
  });
  if (!res.ok) {
    if (res.status === 403) throw new Error('You are not assigned to this client');
    throw new Error('Failed to fetch notes');
  }
  return res.json();
}

export async function createNote(
  clientId: string,
  content: string
): Promise<Note> {
  const res = await fetch(`${API_BASE}/clients/${clientId}/notes`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ content }),
  });
  if (!res.ok) {
    if (res.status === 403) throw new Error('You are not assigned to this client');
    throw new Error('Failed to add note');
  }
  return res.json();
}
