import { useState } from 'react';

function EventHandlingDemo() {
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useState(['Submit Java Lab', 'Review Spring REST']);
  const [lastEvent, setLastEvent] = useState('No event triggered yet');

  const handleChange = (e) => {
    setNoteText(e.target.value);
    setLastEvent(`onChange -> "${e.target.value}"`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (!trimmed) return;
    setNotes((prev) => [...prev, trimmed]);
    setNoteText('');
    setLastEvent(`onSubmit -> Added "${trimmed}"`);
  };

  const handleClear = () => {
    setNotes([]);
    setLastEvent('onClick -> Cleared all notes');
  };

  return (
    <section className="panel">
      <h2>Event Handling Demo (onClick, onChange, onSubmit)</h2>
      <p className="muted">Last event: <code>{lastEvent}</code></p>

      <form onSubmit={handleSubmit} className="inline-form">
        <input
          type="text"
          value={noteText}
          onChange={handleChange}
          placeholder="Add a student task..."
        />
        <button type="submit">Add Task</button>
        <button type="button" className="secondary" onClick={handleClear}>
          Clear All
        </button>
      </form>

      <ul className="task-list">
        {notes.map((item, idx) => (
          <li key={`${item}-${idx}`}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default EventHandlingDemo;
