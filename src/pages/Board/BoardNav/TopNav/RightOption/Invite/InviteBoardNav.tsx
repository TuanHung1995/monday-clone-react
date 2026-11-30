import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';

interface InviteBoardNavProps {
    memberCount?: number;
}

// Generate a stable pastel colour from an index
const avatarColors = ['#00a254', '#0073ea', '#784bd1', '#fdab3d', '#e2445c'];

const InviteBoardNav = ({ memberCount = 5 }: InviteBoardNavProps) => {
    const shownCount = Math.min(memberCount, 3);

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Member avatars */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {Array.from({ length: shownCount }).map((_, i) => (
                    <Tooltip key={i} title={`Member ${i + 1}`} arrow disableInteractive>
                        <Box
                            sx={{
                                width: 28,
                                height: 28,
                                borderRadius: '50%',
                                backgroundColor: avatarColors[i % avatarColors.length],
                                border: '2px solid #1c1f3b',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '11px',
                                fontWeight: 600,
                                color: '#fff',
                                ml: i > 0 ? '-8px' : 0,
                                cursor: 'pointer',
                                transition: 'transform 0.1s',
                                '&:hover': { transform: 'scale(1.1)', zIndex: 10 },
                            }}
                        >
                            {String.fromCharCode(65 + i)}
                        </Box>
                    </Tooltip>
                ))}
                {memberCount > 3 && (
                    <Box
                        sx={{
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            backgroundColor: '#383c68',
                            border: '2px solid #1c1f3b',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px',
                            fontWeight: 600,
                            color: '#c6cad8',
                            ml: '-8px',
                            cursor: 'pointer',
                        }}
                    >
                        +{memberCount - 3}
                    </Box>
                )}
            </Box>

            {/* Invite button */}
            <Tooltip title="Invite members to this board" arrow disableInteractive>
                <Box
                    sx={{
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        px: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 500,
                        color: '#c6cad8',
                        transition: 'background-color 0.12s, border-color 0.12s',
                        '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.07)',
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                    }}
                >
                    <PersonAddOutlinedIcon sx={{ fontSize: 15 }} />
                    Invite
                </Box>
            </Tooltip>
        </Box>
    );
}

export default InviteBoardNav;

