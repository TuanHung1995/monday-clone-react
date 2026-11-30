import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";

import NewTaskButton from "./NewTaskButton";
import SearchBoardOption from "./Search";
import PersonBoardOption from "./Person";
import BoardFilter from "./Filter";
import SortBoardOption from "./Sort";
import HideBoardOption from "./Hide";
import GroupBy from "./GroupBy";


const BoardOptions = () => {

  return (
    <Box
      sx={{
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        py: '8px',
      }}
    >

      <NewTaskButton />

      <Divider orientation="vertical" flexItem sx={{ mx: '8px', borderColor: 'rgba(255,255,255,0.1)', height: '20px', alignSelf: 'center' }} />

      <SearchBoardOption />
      <PersonBoardOption />
      <BoardFilter />
      <SortBoardOption />
      <HideBoardOption />
      <GroupBy />
    </Box>
  )

}

export default BoardOptions;

