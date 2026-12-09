export interface AddTaskGroupPayload {
  boardId: string;
  workspaceId: string;
  teamId: string;
  title: string;
  color: string | null;
}