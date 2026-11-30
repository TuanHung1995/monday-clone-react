import CustomTooltip from "@components/common/Tooltip/CustomTooltip";
import { Table2 } from "lucide-react";
import ToolbarOption from "../ToolbarOption";

const GroupBy = () => {
    return (
        <CustomTooltip title="Group tasks by column values" color="light" placement="bottom">
            <span>
                <ToolbarOption icon={<Table2 size={14} />} label="Group by" />
            </span>
        </CustomTooltip>
    );
};

export default GroupBy;

