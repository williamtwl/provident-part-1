/**
 * Conceptual data model for Client Notes.
 * In production these would map to DB entities (e.g. TypeORM/Prisma).
 */

export interface Client {
  id: string;
  name: string;
}

export interface Note {
  id: string;
  clientId: string;
  authorId: string;
  content: string;
  createdAt: Date;
}
