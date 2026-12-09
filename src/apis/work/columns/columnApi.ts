import axiosClient from '@apis/configs/axiosClient';

export const updateColumnName = async (id: number, title: string ) => {
  
  // use name as parameter in url
  return axiosClient.put(`/columns/${id}?title=${encodeURIComponent(title)}`);
};