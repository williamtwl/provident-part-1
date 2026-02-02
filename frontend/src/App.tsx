import { useState, useEffect, useCallback } from 'react';
import './App.css';
import { fetchClients, fetchNotes, createNote } from './services/api';
import type { Client, Note } from './types';
import { ClientSelector } from './components/ClientSelector';
import { NoteList } from './components/NoteList';
import { AddNoteForm } from './components/AddNoteForm';

export default function App() {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [notesError, setNotesError] = useState<string | null>(null);
  const [clientsLoading, setClientsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setClientsLoading(true);
    fetchClients()
      .then((data) => {
        if (!cancelled) setClients(data);
      })
      .catch(() => {
        if (!cancelled) setClients([]);
      })
      .finally(() => {
        if (!cancelled) setClientsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadNotes = useCallback((clientId: string) => {
    setNotesLoading(true);
    setNotesError(null);
    setNotes([]);
    fetchNotes(clientId)
      .then(setNotes)
      .catch((err) => {
        setNotesError(err instanceof Error ? err.message : 'Failed to load notes');
        setNotes([]);
      })
      .finally(() => setNotesLoading(false));
  }, []);

  useEffect(() => {
    if (selectedClientId) {
      loadNotes(selectedClientId);
    } else {
      setNotes([]);
      setNotesError(null);
    }
  }, [selectedClientId, loadNotes]);

  const handleNoteAdded = useCallback(() => {
    if (selectedClientId) loadNotes(selectedClientId);
  }, [selectedClientId, loadNotes]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Client Notes</h1>
        <p className="mock-auth">Mock advisor: advisor-1</p>
      </header>

      <ClientSelector
        clients={clients}
        selectedId={selectedClientId}
        onSelect={setSelectedClientId}
        loading={clientsLoading}
      />

      {selectedClientId && (
        <section className="notes-section">
          <h2>Notes</h2>
          <NoteList notes={notes} loading={notesLoading} error={notesError} />
          <AddNoteForm
            clientId={selectedClientId}
            onSuccess={handleNoteAdded}
            onSubmit={createNote}
          />
        </section>
      )}
    </div>
  );
}
