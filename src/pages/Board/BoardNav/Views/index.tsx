import { useState } from "react";
import Box from "@mui/material/Box";
import type { View } from "./ViewTab/ViewTab";
import ViewTab from "./ViewTab/ViewTab";
import AddIcon from '@mui/icons-material/Add';

const BoardViews = () => {
    const [activeId, setActiveId] = useState(1);

    const views: View[] = [
        { id: 1, name: "Main Table" },
        { id: 2, name: "Kanban View" },
        { id: 3, name: "Calendar View" },
    ];

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 0,
            }}
        >
            {views.map((view) => (
                <ViewTab
                    viewName={view.name}
                    key={view.id}
                    isActive={activeId === view.id}
                    onClick={() => setActiveId(view.id)}
                />
            ))}

            {/* Add view button */}
            <Box
                sx={{
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    px: '10px',
                    cursor: 'pointer',
                    color: '#6b7099',
                    fontSize: '13px',
                    gap: '4px',
                    borderBottom: '2px solid transparent',
                    '&:hover': { color: '#c6cad8', backgroundColor: 'rgba(255,255,255,0.05)' },
                }}
            >
                <AddIcon sx={{ fontSize: 16 }} />
                <span>Add view</span>
            </Box>
        </Box>
    );
};

export default BoardViews;

