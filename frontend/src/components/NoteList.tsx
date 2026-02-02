import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
  loading?: boolean;
  error: string | null;
}

export function NoteList({ notes, loading, error }: NoteListProps) {
  if (error) {
    return (
      <div className="note-list error" role="alert">
        {error}
      </div>
    );
  }
  if (loading) {
    return <div className="note-list loading">Loading notes…</div>;
  }
  if (notes.length === 0) {
    return <div className="note-list empty">No notes yet. Add one below.</div>;
  }
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note.id} className="note-item">
          <p className="note-content">{note.content}</p>
          <small className="note-meta">
            By {note.authorId} · {new Date(note.createdAt).toLocaleString()}
          </small>
        </li>
      ))}
    </ul>
  );
}
