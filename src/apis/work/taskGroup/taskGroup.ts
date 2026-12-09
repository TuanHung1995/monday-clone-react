import axiosClient from '@apis/configs/axiosClient';
import type { TaskGroupResponse } from '@appTypes/boardTypes';
import type { AddTaskGroupPayload } from '@appTypes/payloads/taskGroupPayload';

export const updateTaskGroupName = async (groupId: string, payload: { title: string, color: string | null }) => {
  return axiosClient.put(`/task-groups/${groupId}`, payload);
};

export const addTaskGroup = async (payload: AddTaskGroupPayload): Promise<TaskGroupResponse> => {
  return axiosClient.post<TaskGroupResponse, TaskGroupResponse>(`/task-groups`, payload);
};