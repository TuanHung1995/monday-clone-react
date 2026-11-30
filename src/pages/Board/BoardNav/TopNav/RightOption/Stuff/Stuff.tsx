import Box from "@mui/material/Box";
import CustomTooltip from "@components/common/Tooltip/CustomTooltip";
import ToolbarOption from "@pages/Board/BoardNav/Options/ToolbarOption";

import { Plug, Bot } from "lucide-react";

const BoardRightNavStuff = () => {

    return (
        <Box className="flex items-center">
            <CustomTooltip title="Integrate" color="light" placement="bottom">
                <span>
                    <ToolbarOption icon={<Plug size={14} />} label="Integrate" />
                </span>
            </CustomTooltip>

            <CustomTooltip title="Automate" color="light" placement="bottom">
                <span>
                    <ToolbarOption icon={<Bot size={14} />} label="Automate" />
                </span>
            </CustomTooltip>
        </Box>
    )

}

export default BoardRightNavStuff;

