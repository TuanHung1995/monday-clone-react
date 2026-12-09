import React, { useState, useRef } from 'react';
import AddIcon from '@mui/icons-material/Add';

interface AddRowProps {
  groupColor: string;
  onAddTask?: (name: string) => Promise<void> | void;
}

const BORDER_COLOR = '#333660';

export const AddRow: React.FC<AddRowProps> = ({ groupColor, onAddTask }) => {
  const [inputting, setInputting] = useState(false);
  const [draft, setDraft] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const committingRef = useRef(false);

  const startInput = () => {
    if (submitting) return;
    setInputting(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const commit = async () => {
    if (committingRef.current) return;
    committingRef.current = true;

    const trimmed = draft.trim();
    if (!trimmed) {
      setDraft('');
      setInputting(false);
      committingRef.current = false;
      return;
    }

    try {
      setSubmitting(true);
      await onAddTask?.(trimmed);
      setDraft('');
      setInputting(false);
    } catch (error) {
      console.error('Failed to add task', error);
    } finally {
      setSubmitting(false);
      committingRef.current = false;
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); void commit(); }
    if (e.key === 'Escape') { setDraft(''); setInputting(false); }
  };

  return (
    <div
      className="flex items-stretch min-h-[34px] transition-colors group"
      style={{ backgroundColor: '#1e2140', borderBottom: `1px solid ${BORDER_COLOR}` }}
      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#252847')}
      onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#1e2140')}
    >
      {/* Spacer for drag handle column */}
      <div className="flex-[0_0_12px]" />

      {/* Color stripe with rounded bottom-left */}
      <div className="flex-[0_0_4px] rounded-bl-sm" style={{ backgroundColor: groupColor }} />

      {/* Checkbox spacer */}
      <div
        className="flex-[0_0_36px] flex items-center justify-center flex-shrink-0"
        style={{ borderRight: `1px solid ${BORDER_COLOR}` }}
      />

      {/* Add task / input */}
      <div
        className="flex-[1_1_240px] min-w-[240px] flex items-center px-3 gap-2 text-[13px]"
        style={{ borderRight: `1px solid ${BORDER_COLOR}` }}
        onClick={!inputting ? startInput : undefined}
      >
        {inputting ? (
          <input
            ref={inputRef}
            value={draft}
            disabled={submitting}
            onChange={e => setDraft(e.target.value)}
            onBlur={() => void commit()}
            onKeyDown={handleKey}
            placeholder={submitting ? "Adding…" : "Task name…"}
            className="flex-1 text-[13px] outline-none rounded px-1 py-0.5 disabled:opacity-60"
            style={{
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid #0073ea',
              color: '#d0d4f0',
              minWidth: 0,
            }}
          />
        ) : (
          <div className="flex items-center gap-2 cursor-pointer" style={{ color: '#6b7099' }}>
            <AddIcon sx={{ fontSize: 15, opacity: 0.7 }} />
            <span className="group-hover:text-[#8b91bc] transition-colors">Add task</span>
          </div>
        )}
      </div>

      {/* Trailing spacer */}
      <div className="flex-1" style={{ backgroundColor: '#242748' }} />
    </div>
  );
};

