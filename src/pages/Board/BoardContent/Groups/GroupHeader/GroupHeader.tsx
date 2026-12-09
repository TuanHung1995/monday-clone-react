import React, { useState, useRef, useEffect } from 'react';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';
import Popover from '@mui/material/Popover';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import DateRangeIcon from '@mui/icons-material/DateRange';
import NumbersIcon from '@mui/icons-material/Numbers';
import ArrowDropDownCircleOutlinedIcon from '@mui/icons-material/ArrowDropDownCircleOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { SortableContext, horizontalListSortingStrategy } from "@dnd-kit/sortable";
import type { ColumnResponse } from "@appTypes/boardTypes";

import { updateTaskGroupName } from '@apis/work/taskGroup/taskGroup';
import { updateColumnName } from '@apis/work/columns/columnApi';

interface GroupHeaderProps {
  groupId: string;
  title: string;
  colorHex: string;
  itemsCount: number;
  totalValue: string;
  columns: ColumnResponse[];
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onRenameGroup?: (newTitle: string) => void;
}

export const GroupHeader: React.FC<GroupHeaderProps> = ({
  groupId,
  title,
  colorHex,
  itemsCount,
  columns,
  collapsed = false,
  onToggleCollapse,
  onRenameGroup,
}) => {
  const [addColumnAnchorEl, setAddColumnAnchorEl] = useState<HTMLDivElement | null>(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setDraftTitle(title); }, [title]);

  const startEditTitle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingTitle(true);
    setDraftTitle(title);
    setTimeout(() => titleInputRef.current?.select(), 0);
  };

  const commitTitle = () => {
    setEditingTitle(false);
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== title) onRenameGroup?.(trimmed);
    else setDraftTitle(title);
    updateTaskGroupName(groupId, { title: trimmed, color: colorHex }); // Assuming group ID is 1 for demonstration; replace with actual ID as needed
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); commitTitle(); }
    if (e.key === 'Escape') { setEditingTitle(false); setDraftTitle(title); }
  };

  const handleAddColumnClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    setAddColumnAnchorEl(event.currentTarget);
  };

  const handleAddColumnClose = () => {
    setAddColumnAnchorEl(null);
  };

  const open = Boolean(addColumnAnchorEl);
  const id = open ? 'add-column-popover' : undefined;

  return (
    <div className="flex flex-col mb-0 group">
      {/* Group Title Row */}
      <div
        className="flex items-center mb-2 mt-5 sticky left-0 z-20 select-none"
        style={{ background: 'transparent' }}
      >
        {/* Collapse toggle */}
        <button
          onClick={onToggleCollapse}
          className="flex items-center justify-center w-5 h-5 mr-1 rounded transition-colors hover:bg-white/10 text-gray-400 flex-shrink-0"
          style={{ color: colorHex }}
        >
          {collapsed
            ? <KeyboardArrowRightIcon sx={{ fontSize: 18 }} />
            : <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />}
        </button>

        {/* Color dot */}
        <div
          className="w-[10px] h-[10px] rounded-full mr-2 flex-shrink-0"
          style={{ backgroundColor: colorHex }}
        />

        {/* Title — click to edit */}
        {editingTitle ? (
          <input
            ref={titleInputRef}
            value={draftTitle}
            onChange={e => setDraftTitle(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={handleTitleKeyDown}
            autoFocus
            className="text-[14px] font-semibold leading-tight rounded px-1 py-0.5 outline-none max-w-[400px]"
            style={{
              color: colorHex,
              letterSpacing: '-0.01em',
              background: 'rgba(0,0,0,0.3)',
              border: `1px solid ${colorHex}`,
              minWidth: 80,
              width: `${Math.max(draftTitle.length, 6)}ch`,
            }}
          />
        ) : (
          <h2
            onClick={startEditTitle}
            className="text-[14px] font-semibold leading-tight cursor-text rounded px-1 py-0.5 hover:bg-white/10 transition-colors truncate max-w-[400px]"
            style={{ color: colorHex, letterSpacing: '-0.01em', userSelect: 'none' }}
          >
            {title}
          </h2>
        )}

        {/* Task count badge */}
        <span
          className="ml-2 text-[11px] font-medium px-1.5 py-0.5 rounded-full flex-shrink-0"
          style={{
            backgroundColor: `${colorHex}22`,
            color: colorHex,
            border: `1px solid ${colorHex}44`,
          }}
        >
          {itemsCount}
        </span>
      </div>

      {/* Column Headers — only show when expanded */}
      {!collapsed && (
        <div
          className="flex items-stretch h-[34px] rounded-t-md text-[12px] font-medium sticky top-0 z-30"
          style={{
            backgroundColor: '#242748',
            border: '1px solid #333660',
            color: '#8b91bc',
          }}
        >
          {/* Drag handle spacer */}
          <div className="flex-[0_0_12px]" />

          {/* Color stripe */}
          <div
            className="flex-[0_0_4px] rounded-tl-md flex-shrink-0"
            style={{ backgroundColor: colorHex }}
          />

          {/* Checkbox spacer */}
          <div
            className="flex-[0_0_36px] border-r flex items-center justify-center flex-shrink-0"
            style={{ borderColor: '#333660' }}
          />

          {/* Task name column */}
          <div
            className="flex-[1_1_240px] min-w-[240px] max-w-[240px] border-r flex items-center px-3 sticky left-[47px] z-10 font-medium"
            style={{ borderColor: '#333660', backgroundColor: '#242748', letterSpacing: '0.01em' }}
          >
            Task
          </div>

          {/* Dynamic columns */}
          <SortableContext items={columns.map(c => c.id)} strategy={horizontalListSortingStrategy}>
            {columns.map((col) => (
              <SortableColumnHeader key={col.id} column={col} />
            ))}
          </SortableContext>

          {/* Add column */}
          <div
            onClick={handleAddColumnClick}
            className="flex-[0_0_36px] flex items-center justify-center cursor-pointer rounded-tr-md transition-colors"
            style={{ color: '#6b7099' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#333660')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
          >
            <AddIcon sx={{ fontSize: 16 }} />
          </div>
        </div>
      )}

      {/* Add Column Popover */}
      <Popover
        id={id}
        open={open}
        anchorEl={addColumnAnchorEl}
        onClose={handleAddColumnClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            mt: 1,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            borderRadius: '8px',
            width: '220px',
            overflow: 'hidden',
            border: '1px solid #333660',
          }
        }}
      >
        <div className="flex flex-col py-1" style={{ backgroundColor: '#1e2140' }}>
          <div className="px-4 py-2 text-[11px] font-semibold tracking-wider" style={{ color: '#6b7099' }}>
            Add column type
          </div>
          {[
            { label: 'Status', icon: <CheckCircleOutlineIcon sx={{ fontSize: 17 }} /> },
            { label: 'Text', icon: <TextFieldsIcon sx={{ fontSize: 17 }} /> },
            { label: 'Person', icon: <PersonOutlineIcon sx={{ fontSize: 17 }} /> },
            { label: 'Date', icon: <DateRangeIcon sx={{ fontSize: 17 }} /> },
            { label: 'Numbers', icon: <NumbersIcon sx={{ fontSize: 17 }} /> },
            { label: 'Dropdown', icon: <ArrowDropDownCircleOutlinedIcon sx={{ fontSize: 17 }} /> },
          ].map((colType, idx) => (
            <div
              key={idx}
              onClick={() => { handleAddColumnClose(); }}
              className="flex items-center gap-3 px-4 py-2 cursor-pointer transition-colors"
              style={{ color: '#c6cad8' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#2d3058')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
            >
              <div style={{ color: '#6b7099', display: 'flex', alignItems: 'center' }}>
                {colType.icon}
              </div>
              <span className="text-[13px]">{colType.label}</span>
            </div>
          ))}
        </div>
      </Popover>
    </div>
  );
};

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableColumnHeader = ({ column }: { column: ColumnResponse }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: column.id,
    data: { type: "COLUMN", column },
  });

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(column.title);
  const inputRef = useRef<HTMLInputElement>(null);

  const getWidthClass = (name: string) => {
    if (name === "STATUS" || name === "PRIORITY") return "flex-[0_0_130px] max-w-[130px] min-w-[130px]";
    if (name === "PERSON" || name === "DATE") return "flex-[0_0_110px] max-w-[130px] min-w-[130px]";
    if (name === "FILES") return "flex-[0_0_80px] max-w-[130px] min-w-[130px]";
    return "flex-[0_0_130px] max-w-[130px] min-w-[130px]";
  };

  const startEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditing(true);
    setDraft(column.title);
    setTimeout(() => inputRef.current?.select(), 0);
  };

  const commit = () => {
    setEditing(false);
    // In a real app: dispatch rename column action
    if (!draft.trim()) setDraft(column.title);
    updateColumnName(column.id, draft.trim());
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); commit(); }
    if (e.key === 'Escape') { setEditing(false); setDraft(column.title); }
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, borderColor: '#333660', color: '#8b91bc', backgroundColor: isDragging ? '#2d3058' : undefined }}
      className={`${getWidthClass(column.title)} border-r flex items-center justify-center transition-colors relative text-[12px] font-medium group/col`}
      onMouseEnter={e => { if (!isDragging) e.currentTarget.style.backgroundColor = '#2d3058'; }}
      onMouseLeave={e => { if (!isDragging) e.currentTarget.style.backgroundColor = ''; }}
    >
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKey}
          autoFocus
          onClick={e => e.stopPropagation()}
          className="w-[90%] text-[12px] font-medium text-center outline-none rounded px-1 py-0.5"
          style={{
            background: '#1a1d38',
            border: '1px solid #0073ea',
            color: '#d0d4f0',
          }}
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing select-none w-full text-center px-2 truncate"
        >
          {column.title}
        </span>
      )}
      <div className="absolute right-0 top-1 bottom-1 w-[2px] rounded-full cursor-col-resize hover:bg-blue-400 transition-colors opacity-0 group-hover/col:opacity-100" />
    </div>
  );
};

