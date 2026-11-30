import { useState } from "react";
import Box from "@mui/material/Box";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import ViewKanbanOutlinedIcon from '@mui/icons-material/ViewKanbanOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

export interface View {
    id: number;
    name: string;
}

interface ViewTabProps {
    viewName?: string;
    isActive?: boolean;
    onClick?: () => void;
}

const viewIconMap: Record<string, React.ReactNode> = {
  "Main Table": <TableChartOutlinedIcon sx={{ fontSize: 15 }} />,
  "Kanban View": <ViewKanbanOutlinedIcon sx={{ fontSize: 15 }} />,
  "Calendar View": <CalendarMonthOutlinedIcon sx={{ fontSize: 15 }} />,
};

const ViewTab = ({ viewName = "", isActive = false, onClick }: ViewTabProps) => {
  const [hovered, setHovered] = useState(false);
  const icon = viewIconMap[viewName];

  return (
    <Box
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        px: '14px',
        cursor: 'pointer',
        borderBottom: isActive ? '2px solid #0073ea' : '2px solid transparent',
        color: isActive ? '#d0d4f0' : '#8b91bc',
        fontSize: '13px',
        fontWeight: isActive ? 500 : 400,
        transition: 'color 0.15s, border-color 0.15s',
        '&:hover': {
          color: '#d0d4f0',
          backgroundColor: 'rgba(255,255,255,0.05)',
        },
        position: 'relative',
        userSelect: 'none',
      }}
    >
      {icon && (
        <Box sx={{ display: 'flex', alignItems: 'center', opacity: isActive ? 1 : 0.6 }}>
          {icon}
        </Box>
      )}
      <span>{viewName}</span>
      {(isActive || hovered) && (
        <Box
          sx={{
            ml: '2px',
            display: 'flex',
            alignItems: 'center',
            color: '#6b7099',
            '&:hover': { color: '#c6cad8' },
          }}
          onClick={(e) => { e.stopPropagation(); }}
        >
          <MoreHorizIcon sx={{ fontSize: 16 }} />
        </Box>
      )}
    </Box>
  );
};

export default ViewTab;
