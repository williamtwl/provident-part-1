import type { Client } from '../types';

interface ClientSelectorProps {
  clients: Client[];
  selectedId: string | null;
  onSelect: (clientId: string) => void;
  loading?: boolean;
}

export function ClientSelector({
  clients,
  selectedId,
  onSelect,
  loading,
}: ClientSelectorProps) {
  return (
    <div className="client-selector">
      <label htmlFor="client-select">Client</label>
      <select
        id="client-select"
        value={selectedId ?? ''}
        onChange={(e) => onSelect(e.target.value || '')}
        disabled={loading}
      >
        <option value="">Select a client…</option>
        {clients.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
