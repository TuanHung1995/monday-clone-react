import axiosClient from '@apis/configs/axiosClient';

export const updateItemName = async (id: string, name: string ) => {
  
  // use name as parameter in url
  return axiosClient.put(`/items/${id}?name=${encodeURIComponent(name)}`);
};