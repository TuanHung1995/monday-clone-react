import { Filter } from "lucide-react";
import ToolbarOption from "../ToolbarOption";
import FilterDropdown from "./Dropdown/FilterDropdown";

const BoardFilter = () => {
    return (
        <ToolbarOption icon={<Filter size={14} />} label="Filter">
            <FilterDropdown />
        </ToolbarOption>
    );
}

export default BoardFilter;

