import { useQuery, useMutation } from "@tanstack/react-query";
import { HeaderFORM, HeaderJSON, URLS } from "../libs";

//!add
export const addData = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (data) => {
      const response = await URLS.post(`/master-data`, data, HeaderJSON);
      return response;
    },
    onSuccess,
    onError,
  });
};

export const useDetailData = (id) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["detail_data", id],
    queryFn: async () => {
      return await URLS.get(`/master-data/${id}`, HeaderJSON).then(
        (res) => res.data.query,
      );
    },
    enabled: !!id,
    staleTime: 5000,
    refetchOnMount: "always",
  });
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};

export const useData = ({ param1, param2 }) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["all_data", param1, param2],
    queryFn: async () => {
      return await URLS.get(
        `/master-data?param1=${param1}&param2=${param2}`,
        HeaderJSON,
      ).then((res) => res.data.query);
    },
    enabled: !!param1 && !!param2,
    staleTime: 5000,
    refetchOnMount: "always",
  });
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};

//todo edit
export const editData = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await URLS.put(`/master-data/${id}`, data, HeaderJSON);
      return response;
    },
    onSuccess,
    onError,
  });
};
