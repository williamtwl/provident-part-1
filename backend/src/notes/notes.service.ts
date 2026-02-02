import { Injectable } from '@nestjs/common';
import { Note } from '../types/entities';
import { noteStore, clientStore, getNextNoteId } from '../data/store';
import { CreateNoteDto } from './dto/create-note.dto';

@Injectable()
export class NotesService {
  /**
   * List notes for a client. Caller (guard) ensures requester is assigned to client.
   */
  listByClientId(clientId: string): Note[] {
    const client = clientStore.find((c) => c.id === clientId);
    if (!client) return [];
    return [...noteStore.filter((n) => n.clientId === clientId)].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  /**
   * Add a note. Guard ensures requester is assigned and we use their authorId.
   */
  create(clientId: string, dto: CreateNoteDto): Note {
    const client = clientStore.find((c) => c.id === clientId);
    if (!client) {
      throw new Error('Client not found');
    }
    const note: Note = {
      id: getNextNoteId(),
      clientId,
      authorId: dto.authorId,
      content: dto.content.trim(),
      createdAt: new Date(),
    };
    noteStore.push(note);
    return note;
  }
}
