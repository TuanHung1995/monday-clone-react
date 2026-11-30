import Box from "@mui/material/Box";
import AddIcon from "@mui/icons-material/Add";
import AddTaskDropdown from "./Dropdown/AddTaskDropdown";

import { ADD_TASK_BUTTON_BG_COLOR_DARK } from "@utils/constants";

const NewTaskButton = () => {

    return (
        <Box
            sx={{
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                mr: '8px',
                backgroundColor: ADD_TASK_BUTTON_BG_COLOR_DARK,
                borderRadius: '6px',
                cursor: 'pointer',
                overflow: 'hidden',
                flexShrink: 0,
                '&:hover': {
                    backgroundColor: '#1a84ff',
                },
                transition: 'background-color 0.15s',
            }}
        >
            {/* Main "New task" button */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    px: '12px',
                    height: '100%',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#fff',
                    letterSpacing: '0.01em',
                }}
                component="span"
            >
                <AddIcon sx={{ fontSize: 17 }} />
                New task
            </Box>
            {/* Dropdown splitter */}
            <Box
                sx={{
                    borderLeft: '1px solid rgba(255,255,255,0.3)',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                }}
            >
                <AddTaskDropdown />
            </Box>
        </Box>
    )
}

export default NewTaskButton;

