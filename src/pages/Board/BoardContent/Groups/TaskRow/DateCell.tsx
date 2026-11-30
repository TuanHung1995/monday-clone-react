import React, { useState } from 'react';
import Popover from '@mui/material/Popover';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import EventIcon from '@mui/icons-material/Event';
import ClearIcon from '@mui/icons-material/Clear';

interface DateCellProps {
  value: string; // ISO date string "YYYY-MM-DD" or ""
  widthClass: string;
  onChange: (newDate: string) => void;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Su','Mo','Tu','We','Th','Fr','Sa'];

const BORDER = '#333660';
const BG = '#1a1d38';
const HOVER = '#2d3058';

function parseDate(val: string): Date | null {
  if (!val) return null;
  const d = new Date(val + 'T00:00:00');
  return isNaN(d.getTime()) ? null : d;
}

function formatDisplay(val: string): string {
  const d = parseDate(val);
  if (!d) return '';
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

function toISO(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function firstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export const DateCell: React.FC<DateCellProps> = ({ value, widthClass, onChange }) => {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const today = new Date();

  const selected = parseDate(value);
  const [viewYear, setViewYear] = useState(selected?.getFullYear() ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(selected?.getMonth() ?? today.getMonth());

  const open = Boolean(anchorEl);

  const handleOpen = (e: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(e.currentTarget);
    // reset view to selected or today
    const d = parseDate(value);
    setViewYear(d?.getFullYear() ?? today.getFullYear());
    setViewMonth(d?.getMonth() ?? today.getMonth());
  };

  const handleClose = () => setAnchorEl(null);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const selectDay = (day: number) => {
    onChange(toISO(viewYear, viewMonth, day));
    handleClose();
  };

  const clearDate = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
  };

  const totalDays = daysInMonth(viewYear, viewMonth);
  const startDay = firstDayOfMonth(viewYear, viewMonth);

  const todayISO = toISO(today.getFullYear(), today.getMonth(), today.getDate());
  const displayText = formatDisplay(value);

  return (
    <>
      <div
        onClick={handleOpen}
        className={`${widthClass} flex items-center justify-center cursor-pointer transition-colors group/date`}
        style={{ borderRight: `1px solid ${BORDER}`, position: 'relative' }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = HOVER)}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
      >
        {displayText ? (
          <div className="flex items-center gap-1.5 text-[12px] font-medium" style={{ color: '#c6cad8' }}>
            <EventIcon sx={{ fontSize: 13, color: '#6b7099' }} />
            <span>{displayText}</span>
            <span
              onClick={clearDate}
              className="opacity-0 group-hover/date:opacity-100 transition-opacity cursor-pointer hover:text-red-400"
              style={{ color: '#6b7099' }}
            >
              <ClearIcon sx={{ fontSize: 12 }} />
            </span>
          </div>
        ) : (
          <EventIcon sx={{ fontSize: 15, color: '#4a4f7a' }} className="opacity-0 group-hover/date:opacity-60 transition-opacity" />
        )}
      </div>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
        PaperProps={{
          sx: {
            mt: 0.5,
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 12px 32px rgba(0,0,0,0.4)',
            border: `1px solid ${BORDER}`,
            backgroundColor: BG,
            width: 240,
          }
        }}
      >
        {/* Calendar header */}
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ borderBottom: `1px solid ${BORDER}` }}
        >
          <button
            onClick={prevMonth}
            className="w-7 h-7 flex items-center justify-center rounded-md transition-colors"
            style={{ color: '#8b91bc' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = HOVER)}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
          >
            <ChevronLeftIcon sx={{ fontSize: 18 }} />
          </button>

          <span className="text-[13px] font-semibold" style={{ color: '#d0d4f0' }}>
            {MONTHS[viewMonth]} {viewYear}
          </span>

          <button
            onClick={nextMonth}
            className="w-7 h-7 flex items-center justify-center rounded-md transition-colors"
            style={{ color: '#8b91bc' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = HOVER)}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
          >
            <ChevronRightIcon sx={{ fontSize: 18 }} />
          </button>
        </div>

        {/* Day-of-week labels */}
        <div className="grid grid-cols-7 px-3 pt-3 pb-1">
          {DAYS.map(d => (
            <div
              key={d}
              className="text-center text-[11px] font-semibold pb-1"
              style={{ color: '#6b7099' }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 px-3 pb-3 gap-y-0.5">
          {/* Empty cells for the first week offset */}
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {Array.from({ length: totalDays }).map((_, i) => {
            const day = i + 1;
            const iso = toISO(viewYear, viewMonth, day);
            const isSelected = iso === value;
            const isToday = iso === todayISO;

            return (
              <button
                key={day}
                onClick={() => selectDay(day)}
                className="w-7 h-7 mx-auto flex items-center justify-center rounded-full text-[12px] font-medium transition-colors"
                style={{
                  backgroundColor: isSelected ? '#0073ea' : 'transparent',
                  color: isSelected ? '#fff' : isToday ? '#0073ea' : '#c6cad8',
                  fontWeight: isSelected || isToday ? 600 : 400,
                  outline: isToday && !isSelected ? `1.5px solid #0073ea33` : 'none',
                }}
                onMouseEnter={e => { if (!isSelected) e.currentTarget.style.backgroundColor = HOVER; }}
                onMouseLeave={e => { if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Footer — Today shortcut */}
        <div
          className="flex items-center justify-center py-2"
          style={{ borderTop: `1px solid ${BORDER}` }}
        >
          <button
            onClick={() => { selectDay(today.getDate()); setViewYear(today.getFullYear()); setViewMonth(today.getMonth()); }}
            className="text-[12px] font-medium px-3 py-1 rounded-md transition-colors"
            style={{ color: '#0073ea' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0073ea18')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
          >
            Today
          </button>
        </div>
      </Popover>
    </>
  );
};
