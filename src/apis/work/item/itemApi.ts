import axiosClient from '@apis/configs/axiosClient';
import type { ItemResponse } from '@appTypes/boardTypes';
import type { AddItemPayload } from '@appTypes/payloads/itemPayloads';

export const updateItemName = async (id: string, name: string ) => {
  return axiosClient.put(`/items/${id}?name=${encodeURIComponent(name)}`);
};

export const addItem = async (payload: AddItemPayload): Promise<ItemResponse> => {
  return axiosClient.post<ItemResponse, ItemResponse>(`/items`, payload);
};