import axiosClient from '@apis/configs/axiosClient';
import type { ItemResponse } from '@appTypes/boardTypes';

export const updateItemName = async (id: string, name: string ) => {
  return axiosClient.put(`/items/${id}?name=${encodeURIComponent(name)}`);
};

export interface AddItemPayload {
  boardId: string;
  workspaceId: string;
  teamId: string;
  groupId: string;
  name: string;
}

export const addItem = async (payload: AddItemPayload): Promise<ItemResponse> => {
  return axiosClient.post<ItemResponse, ItemResponse>(`/items`, payload);
};