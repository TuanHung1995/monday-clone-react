import { useState } from "react";
import Box from "@mui/material/Box";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  DragOverlay,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import type { TaskGroupWithItems, ColumnResponse, ItemWithValues } from "@appTypes/boardTypes";
import { reorderGroup, reorderColumn, reorderItem } from "@apis/work/boardApi";
import { addItem } from "@apis/work/item/itemApi";
import { addTaskGroup } from "@apis/work/taskGroup/taskGroup";
import { TaskTable } from "./TaskTable/TaskTable";
import AddIcon from "@mui/icons-material/Add";

type ActiveItem =
  | { type: "GROUP"; group: TaskGroupWithItems }
  | { type: "COLUMN"; column: ColumnResponse }
  | { type: "TASK"; task: ItemWithValues; groupId: string }
  | null;

interface BoardContentProps {
  boardId: string;
  workspaceId: string;
  teamId: string;
  groups: TaskGroupWithItems[];
  columns: ColumnResponse[];
  setGroups: React.Dispatch<React.SetStateAction<TaskGroupWithItems[]>>;
  setColumns: React.Dispatch<React.SetStateAction<ColumnResponse[]>>;
}

export default function BoardContent({
  boardId,
  workspaceId,
  teamId,
  groups,
  columns,
  setGroups,
  setColumns,
}: BoardContentProps) {
  const [activeItem, setActiveItem] = useState<ActiveItem>(null);
  const [addingGroup, setAddingGroup] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const onDragOver = (ev: any) => {
    const { active, over } = ev;
    if (!active || !over) return;
    
    const activeData = active.data?.current;
    const overData = over.data?.current;
    if (!activeData || !overData) return;

    if (activeData.type === "TASK") {
      const sourceGroupId = activeData.groupId;
      const targetGroupId = overData.type === "TASK" ? overData.groupId : (overData.type === "GROUP" ? over.id : null);
      
      if (!targetGroupId || sourceGroupId === targetGroupId) return;

      setGroups((prevGroups) => {
        const sourceGroup = prevGroups.find((g) => g.id === sourceGroupId);
        const targetGroup = prevGroups.find((g) => g.id === targetGroupId);
        if (!sourceGroup || !targetGroup) return prevGroups;

        const activeIdx = sourceGroup.items.findIndex((t) => t.id === active.id);
        const overIdx = overData.type === "TASK" 
          ? targetGroup.items.findIndex((t) => t.id === over.id)
          : targetGroup.items.length;

        if (activeIdx === -1) return prevGroups;

        const nextGroups = prevGroups.map((g) => ({ ...g, items: [...g.items] }));
        const nextSourceGroup = nextGroups.find((g) => g.id === sourceGroupId)!;
        const nextTargetGroup = nextGroups.find((g) => g.id === targetGroupId)!;

        const [moved] = nextSourceGroup.items.splice(activeIdx, 1);
        moved.groupId = targetGroupId;

        const insertIdx = overIdx >= 0 ? overIdx : nextTargetGroup.items.length;
        nextTargetGroup.items.splice(insertIdx, 0, moved);

        active.data.current.groupId = targetGroupId;

        return nextGroups;
      });
    }
  };

  const onDragStart = (ev: DragStartEvent) => {
    const data = ev.active.data?.current;
    if (!data) { setActiveItem(null); return; }
    if (data.type === "GROUP") setActiveItem({ type: "GROUP", group: data.group });
    else if (data.type === "COLUMN") setActiveItem({ type: "COLUMN", column: data.column });
    else if (data.type === "TASK") setActiveItem({ type: "TASK", task: data.task, groupId: data.groupId });
    else setActiveItem(null);
  };

  const onDragEnd = (ev: DragEndEvent) => {
    const active = ev.active;
    const over = ev.over;
    if (!active || !over) { setActiveItem(null); return; }

    const activeData = active.data?.current;
    const overData = over.data?.current;

    if (!activeData || !overData) { setActiveItem(null); return; }

    if (activeData.type === "GROUP" && overData.type === "GROUP") {
      const fromIndex = groups.findIndex((g) => g.id === active.id);
      const toIndex = groups.findIndex((g) => g.id === over.id);
      if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) {
        const newGroups = arrayMove(groups, fromIndex, toIndex);
        const prevId = toIndex > 0 ? newGroups[toIndex - 1].id : null;
        const nextId = toIndex < newGroups.length - 1 ? newGroups[toIndex + 1].id : null;
        reorderGroup({ targetId: active.id.toString(), previousId: prevId, nextId: nextId })
          .catch(err => console.error("Failed to reorder group", err));
        setGroups(newGroups.map((g, idx) => ({ ...g, position: idx })));
      }
    }

    if (activeData.type === "COLUMN" && overData.type === "COLUMN") {
      const fromIndex = columns.findIndex((c) => c.id === active.id);
      const toIndex = columns.findIndex((c) => c.id === over.id);
      if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) {
        const newCols = arrayMove(columns, fromIndex, toIndex);
        const prevId = toIndex > 0 ? newCols[toIndex - 1].id : null;
        const nextId = toIndex < newCols.length - 1 ? newCols[toIndex + 1].id : null;
        reorderColumn({ targetId: Number(active.id), previousId: prevId ? Number(prevId) : null, nextId: nextId ? Number(nextId) : null })
          .catch(err => console.error("Failed to reorder column", err));
        setColumns(newCols);
      }
    }

    if (activeData.type === "TASK" && (overData.type === "TASK" || overData.type === "GROUP")) {
      const targetGroupId = activeData.groupId;
      const nextGroups = groups.map((g) => ({ ...g, items: [...g.items] }));
      const group = nextGroups.find((g) => g.id === targetGroupId);
      
      if (group) {
        const activeIdx = group.items.findIndex((t) => t.id === active.id);
        const overIdx = overData.type === "TASK" ? group.items.findIndex((t) => t.id === over.id) : activeIdx;

        if (activeIdx !== -1 && overIdx !== -1 && activeIdx !== overIdx) {
          const [moved] = group.items.splice(activeIdx, 1);
          group.items.splice(overIdx, 0, moved);
        }

        const finalIdx = group.items.findIndex((t) => t.id === active.id);
        const prevId = finalIdx > 0 ? group.items[finalIdx - 1].id : null;
        const nextId = finalIdx < group.items.length - 1 ? group.items[finalIdx + 1].id : null;

        reorderItem({ targetId: active.id.toString(), previousId: prevId, nextId: nextId, targetGroupId })
          .catch(err => console.error("Failed to reorder item", err));

        setGroups(nextGroups);
      }
    }

    setActiveItem(null);
  };

  const handleAddTask = async (groupId: string, name: string) => {
    const createdItem = await addItem({
      boardId,
      workspaceId,
      teamId,
      groupId,
      name,
    });

    setGroups((prevGroups) =>
      prevGroups.map((g) => {
        if (g.id !== groupId) return g;
        if (g.items.some((item) => item.id === createdItem.id)) return g;
        return {
          ...g,
          items: [...g.items, { ...createdItem, columnValues: {} }],
        };
      })
    );
  };

  const handleAddGroup = async () => {
    if (addingGroup) return;
    try {
      setAddingGroup(true);
      const createdGroup = await addTaskGroup({
        boardId,
        workspaceId,
        teamId,
        title: "New Group",
        color: null,
      });

      setGroups((prevGroups) => {
        if (prevGroups.some((g) => g.id === createdGroup.id)) return prevGroups;
        return [...prevGroups, { ...createdGroup, items: [] }];
      });
    } catch (error) {
      console.error("Failed to add task group", error);
    } finally {
      setAddingGroup(false);
    }
  };

  const orderedGroups = [...groups].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <Box sx={{ p: '24px 32px', bgcolor: '#181b34', minHeight: 'calc(100vh - 160px)' }}>
      <DndContext sensors={sensors} onDragStart={onDragStart} onDragOver={onDragOver} onDragEnd={onDragEnd}>
        <SortableContext items={orderedGroups.map((g) => g.id)} strategy={verticalListSortingStrategy}>
          <Box sx={{ width: "fit-content", minWidth: '100%' }}>
            {orderedGroups.map((g) => (
              <TaskTable key={g.id} group={g} columns={columns} onAddTask={handleAddTask} />
            ))}
          </Box>
        </SortableContext>

        {/* Add Group button */}
        <Box
          onClick={() => void handleAddGroup()}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            mt: '12px',
            px: '16px',
            py: '8px',
            width: 'fit-content',
            borderRadius: '6px',
            cursor: addingGroup ? 'wait' : 'pointer',
            opacity: addingGroup ? 0.6 : 1,
            pointerEvents: addingGroup ? 'none' : 'auto',
            fontSize: '13px',
            fontWeight: 500,
            color: '#6b7099',
            transition: 'background-color 0.12s, color 0.12s',
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.06)', color: '#c6cad8' },
          }}
        >
          <AddIcon sx={{ fontSize: 16 }} />
          {addingGroup ? "Adding group…" : "Add group"}
        </Box>

        <DragOverlay>
          {activeItem?.type === "GROUP" && (
            <div style={{ padding: '10px 16px', background: '#242748', borderRadius: 6, boxShadow: '0 8px 24px rgba(0,0,0,0.3)', fontSize: 14, color: '#d0d4f0', fontWeight: 600, border: '1px solid #333660' }}>
              {activeItem.group.title}
            </div>
          )}
          {activeItem?.type === "COLUMN" && (
            <div style={{ padding: '8px 14px', background: '#242748', borderRadius: 6, boxShadow: '0 6px 18px rgba(0,0,0,0.25)', fontSize: 12, color: '#8b91bc', fontWeight: 500, border: '1px solid #333660' }}>
              {activeItem.column.title}
            </div>
          )}
          {activeItem?.type === "TASK" && (
            <div style={{ padding: '8px 14px', background: '#252847', borderRadius: 6, boxShadow: '0 8px 24px rgba(0,0,0,0.3)', fontSize: 13, color: '#d0d4f0', border: '1px solid #333660' }}>
              {activeItem.task.name}
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </Box>
  );
}

