import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import BoardRightNavStuff from "./Stuff/Stuff";
import InviteBoardNav from "./Invite/InviteBoardNav";
import Divider from "@mui/material/Divider";

import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';

const RightBoardNavOption = () => {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <BoardRightNavStuff />

            <Divider orientation="vertical" flexItem sx={{ mx: '6px', borderColor: 'rgba(255,255,255,0.1)', height: '20px', alignSelf: 'center' }} />

            <InviteBoardNav memberCount={5} />

            <Tooltip title="More options" arrow disableInteractive>
                <Box
                    sx={{
                        ml: '4px',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        color: '#8b91bc',
                        '&:hover': { backgroundColor: 'rgba(255,255,255,0.08)', color: '#c6cad8' },
                        transition: 'background-color 0.12s',
                    }}
                >
                    <MoreHorizOutlinedIcon sx={{ fontSize: 20 }} />
                </Box>
            </Tooltip>
        </Box>
    )
}

export default RightBoardNavOption;

