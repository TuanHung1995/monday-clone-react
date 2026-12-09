import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import NavbarHome from "@pages/Board/BoardNav";
import TaskGroups from "@pages/Board/BoardContent/Groups";

import { useParams } from "react-router-dom";
import { useBoardDetails } from "@hooks/useBoardDetails";

import { getBoardDetails } from "@apis/work/boardApi";

const BoardPage = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const { board, name, groups, columns, setGroups, setColumns, loading, error } = useBoardDetails(boardId);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#181b34' }}>
      <NavbarHome boardName={name || "Project Alpha"} />
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, p: 6 }}>
          <CircularProgress sx={{ color: '#0073ea' }} size={36} thickness={3} />
        </Box>
      ) : error ? (
        <Box
          sx={{
            p: 4,
            mx: 4,
            mt: 4,
            borderRadius: '8px',
            backgroundColor: 'rgba(226, 68, 92, 0.1)',
            border: '1px solid rgba(226, 68, 92, 0.3)',
            color: '#e2445c',
            fontSize: 14,
          }}
        >
          Could not load board — {error.message}
        </Box>
      ) : (
        <TaskGroups
          boardId={board?.id || boardId || ""}
          workspaceId={board?.workspaceId || ""}
          teamId={board?.teamId || ""}
          groups={groups}
          columns={columns}
          setGroups={setGroups} 
          setColumns={setColumns}
        />
      )}
    </Box>
  );
}

export default BoardPage;

