import { EyeOff } from "lucide-react";
import ToolbarOption from "../ToolbarOption";

const HideBoardOption = () => {
    return (
        <ToolbarOption icon={<EyeOff size={14} />} label="Hide" />
    );
}

export default HideBoardOption;

