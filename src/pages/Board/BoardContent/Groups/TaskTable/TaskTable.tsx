// src/pages/Board/BoardContent/Groups/TaskTable/TaskTable.tsx
import React, { useState } from 'react';
import Box from "@mui/material/Box";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { TaskGroupWithItems, ColumnResponse } from "@appTypes/boardTypes";
import { GroupHeader } from '../GroupHeader/GroupHeader';
import { TaskRow } from '../TaskRow/TaskRow';
import { AddRow } from '../AddRow/AddRow';

interface TaskTableProps {
  group: TaskGroupWithItems;
  columns: ColumnResponse[];
  onRenameGroup?: (groupId: string, newTitle: string) => void;
  onAddTask?: (groupId: string, name: string) => Promise<void> | void;
}

// Richer set of colour-coded group colours matching Monday's palette
const groupColors = [
  'rgb(87, 155, 252)',   // Blue
  'rgb(0, 200, 117)',    // Green
  'rgb(253, 171, 61)',   // Amber
  'rgb(226, 68, 92)',    // Red
  'rgb(120, 75, 209)',   // Purple
  'rgb(102, 204, 204)',  // Teal
];

export const TaskTable: React.FC<TaskTableProps> = ({ group, columns, onRenameGroup, onAddTask }) => {
  const [collapsed, setCollapsed] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: group.id,
    data: { type: "GROUP", group },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    marginBottom: '8px',
  } as React.CSSProperties;

  const groupColor = groupColors[(group.position ?? 0) % groupColors.length];

  return (
    <Box
      ref={setNodeRef}
      style={style}
      className="relative w-full max-w-full overflow-x-auto pb-1 shrink-0 flex flex-col"
    >
      {/* Draggable handle wraps only the GroupHeader */}
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <GroupHeader
          groupId={group.id}
          title={group.title}
          colorHex={groupColor}
          itemsCount={group.items.length}
          totalValue="0"
          columns={columns}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(c => !c)}
          onRenameGroup={(newTitle) => onRenameGroup?.(group.id, newTitle)}
        />
      </div>

      {!collapsed && (
        <div
          className="flex flex-col overflow-y-auto resize-y min-h-[72px] rounded-b-md"
          style={{ maxHeight: '216px', backgroundColor: 'transparent' }}
        >
          <SortableContext items={group.items.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            {group.items.map(task => (
              <TaskRow
                key={task.id}
                task={task}
                groupId={group.id}
                groupColor={groupColor}
                columns={columns}
              />
            ))}
          </SortableContext>

          <AddRow
            groupColor={groupColor}
            onAddTask={(name) => onAddTask?.(group.id, name)}
          />
        </div>
      )}
    </Box>
  );
};

