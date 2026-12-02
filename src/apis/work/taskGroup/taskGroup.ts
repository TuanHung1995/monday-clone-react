import axiosClient from '@apis/configs/axiosClient';

export const updateTaskGroupName = async (groupId: string, payload: { title: string, color: string | null }) => {
  return axiosClient.put(`/task-groups/${groupId}`, payload);
};