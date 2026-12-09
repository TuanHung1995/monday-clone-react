// src/pages/Board/BoardContent/Groups/TaskRow/TaskRow.tsx
import React, { useState, useRef } from 'react';
import Checkbox from '@mui/material/Checkbox';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ItemWithValues, ColumnResponse } from "@appTypes/boardTypes";
import { StatusCell } from './StatusCell';
import { DateCell } from './DateCell';

import { updateItemName } from '@apis/work/item/itemApi';

interface TaskRowProps {
  task: ItemWithValues;
  groupId: string;
  groupColor: string;
  columns: ColumnResponse[];
}

const BORDER_COLOR = '#333660';
const ROW_BG = '#1e2140';
const ROW_HOVER_BG = '#252847';

export const TaskRow: React.FC<TaskRowProps> = ({ task, groupId, groupColor, columns }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { type: "TASK", task, groupId },
  });

  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(task.name);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const startEditName = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingName(true);
    setDraftName(task.name);
    setTimeout(() => nameInputRef.current?.select(), 0);
  };

  const commitName = () => {
    setEditingName(false);
    const trimmed = draftName.trim();
    if (!trimmed) setDraftName(task.name);
    // In a real app: dispatch rename task action with trimmed value
    updateItemName(task.id, trimmed);
  };

  const handleNameKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); commitName(); }
    if (e.key === 'Escape') { setEditingName(false); setDraftName(task.name); }
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, backgroundColor: ROW_BG, borderBottom: `1px solid ${BORDER_COLOR}` }}
      className="flex items-stretch min-h-[36px] transition-colors group relative"
      onMouseEnter={e => { if (!isDragging) (e.currentTarget as HTMLElement).style.backgroundColor = ROW_HOVER_BG; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = ROW_BG; }}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="flex-[0_0_12px] flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing"
        style={{ color: '#6b7099' }}
      >
        <DragIndicatorIcon sx={{ fontSize: 13 }} />
      </div>

      {/* Group color stripe */}
      <div className="flex-[0_0_4px]" style={{ backgroundColor: groupColor }} />

      {/* Checkbox */}
      <div
        className="flex-[0_0_36px] flex items-center justify-center flex-shrink-0"
        style={{ borderRight: `1px solid ${BORDER_COLOR}` }}
      >
        <Checkbox
          size="small"
          sx={{
            padding: '3px',
            '& .MuiSvgIcon-root': { fontSize: 16, color: '#4a4f7a' },
            '&.Mui-checked .MuiSvgIcon-root': { color: '#0073ea' },
          }}
        />
      </div>

      {/* Task name — click to edit inline */}
      <div
        className="flex-[1_1_240px] min-w-[240px] max-w-[240px] flex items-center px-3 sticky left-[47px] z-10 text-[13px] font-normal gap-2 group/name"
        style={{
          borderRight: `1px solid ${BORDER_COLOR}`,
          backgroundColor: 'inherit',
          color: '#d0d4f0',
        }}
      >
        {editingName ? (
          <input
            ref={nameInputRef}
            value={draftName}
            onChange={e => setDraftName(e.target.value)}
            onBlur={commitName}
            onKeyDown={handleNameKey}
            autoFocus
            className="flex-1 text-[13px] outline-none rounded px-1 py-0.5"
            style={{
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid #0073ea',
              color: '#d0d4f0',
              minWidth: 0,
            }}
          />
        ) : (
          <>
            <span
              onClick={startEditName}
              className="truncate max-w-full cursor-text hover:text-white transition-colors"
            >
              {draftName}
            </span>
            <span
              className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 cursor-pointer"
              style={{ color: '#6b7099' }}
            >
              <OpenInNewIcon sx={{ fontSize: 13 }} />
            </span>
          </>
        )}
      </div>

      {/* Dynamic columns */}
      {columns.map((col) => {
        const type = col.type;
        const colValueObj = task.columnValues[col.id.toString()];
        const cellValue = colValueObj?.textValue || colValueObj?.value || "";

        const widthClass =
          type === "STATUS" || type === "PRIORITY" ? "flex-[0_0_130px]" :
          type === "PERSON" || type === "DATE" ? "flex-[0_0_130px]" :
          type === "FILES" ? "flex-[0_0_80px]" : "flex-[0_0_130px]";

        if (type === "PERSON") {
          return (
            <div
              key={col.id}
              className={`${widthClass} flex items-center justify-center`}
              style={{ borderRight: `1px solid ${BORDER_COLOR}` }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-semibold"
                style={{ backgroundColor: '#00a254' }}
              >
                {(cellValue || "JD").substring(0, 2).toUpperCase()}
              </div>
            </div>
          );
        }

        if (type === "STATUS") {
          return (
            <StatusCell
              key={col.id}
              initialValue={cellValue}
              type="status"
              widthClass={widthClass}
              onChange={(newVal) => console.log(`Update Task ${task.id} Status to ${newVal}`)}
            />
          );
        }

        if (type === "PRIORITY") {
          return (
            <StatusCell
              key={col.id}
              initialValue={cellValue}
              type="priority"
              widthClass={widthClass}
              onChange={(newVal) => console.log(`Update Task ${task.id} Priority to ${newVal}`)}
            />
          );
        }

        if (type === "DATE") {
          return (
            <DateCell
              key={col.id}
              value={cellValue}
              widthClass={widthClass}
              onChange={(newDate) => console.log(`Update Task ${task.id} Date to ${newDate}`)}
            />
          );
        }

        if (type === "FILES") {
          return (
            <div
              key={col.id}
              className={`${widthClass} flex items-center justify-center gap-1 cursor-pointer transition-colors`}
              style={{ borderRight: `1px solid ${BORDER_COLOR}`, color: '#6b7099' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = ROW_HOVER_BG)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
            >
              <InsertDriveFileOutlinedIcon sx={{ fontSize: 15 }} />
            </div>
          );
        }

        return (
          <div
            key={col.id}
            className={`${widthClass} flex items-center justify-center text-[13px]`}
            style={{ borderRight: `1px solid ${BORDER_COLOR}`, color: '#8b91bc' }}
          >
            {cellValue}
          </div>
        );
      })}

      {/* Footer spacer */}
      <div
        className="flex-[0_0_36px] flex-shrink-0"
        style={{ backgroundColor: '#242748', borderLeft: `1px solid ${BORDER_COLOR}` }}
      />
    </div>
  );
};
