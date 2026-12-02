import { X } from 'lucide-react';

export default function SessionNotes({ notes, onClose }) {
  if (!notes) return null;

  return (
    <section className="stage-intro stage-intro-compact session-notes">
      <div className="stage-intro-toolbar">
        <p className="intro-talk-point">{notes.timing || 'Speaker notes'}</p>
        {onClose && (
          <button type="button" className="overview-close" onClick={onClose} aria-label="Hide notes">
            <X size={16} />
          </button>
        )}
      </div>
      <div className="session-notes-card intro-card">
        <h3>Say this</h3>
        <ul>
          {notes.say?.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
