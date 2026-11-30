import Tooltip from "@mui/material/Tooltip";
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import ToolbarOption from "../ToolbarOption";

const PersonBoardOption = () => {
    return (
        <Tooltip title="Filter board by person" arrow disableInteractive>
            <span>
                <ToolbarOption icon={<AccountCircleOutlinedIcon sx={{ fontSize: 15 }} />} label="Person" />
            </span>
        </Tooltip>
    );
}

export default PersonBoardOption;

