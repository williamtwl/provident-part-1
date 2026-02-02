import { useState, FormEvent } from 'react';

interface AddNoteFormProps {
  clientId: string | null;
  onSuccess: () => void;
  onSubmit: (clientId: string, content: string) => Promise<unknown>;
}

export function AddNoteForm({
  clientId,
  onSuccess,
  onSubmit,
}: AddNoteFormProps) {
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientId || !content.trim()) return;
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(clientId, content.trim());
      setContent('');
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add note');
    } finally {
      setSubmitting(false);
    }
  };

  const disabled = !clientId || !content.trim() || submitting;

  return (
    <form className="add-note-form" onSubmit={handleSubmit}>
      <label htmlFor="note-content">New note</label>
      <textarea
        id="note-content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a note…"
        rows={3}
        disabled={!clientId}
      />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" disabled={disabled}>
        {submitting ? 'Adding…' : 'Add note'}
      </button>
    </form>
  );
}
