import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
interface createUser {
  id: number | string;
  first_name?: string;
  last_name?: string;
  address?: any;
  gender?: any;
}
export const useUser = () => {
  const QueryClient = useQueryClient();
  const getUser = () =>
    useQuery({
      queryKey: ["user-key"],
      queryFn: () => api.get("user").then((res) => res.data),
    });
  const deleteUser = () =>
    useMutation({
      mutationFn: (id: string) => api.delete(`/user/${id}`),
      onSuccess: () => {
        QueryClient.invalidateQueries({ queryKey: ["user-key"] });
      },
    });
  const createUser = () =>
    useMutation({
      mutationFn: (newUser: createUser) =>
        api.post(`/user`, newUser).then((res) => res.data),
      onSuccess: () => {
        QueryClient.invalidateQueries({ queryKey: ["user-key"] });
      },
    });
  const updateUser = () =>
    useMutation({
      mutationFn: ({ id, updated }: { id: string; updated: any }) =>
        api.put(`/user/${id}`, updated).then((res) => res.data),
      onSuccess: (data) => {
        QueryClient.setQueryData(["user-key"], (item: any) =>
          item.map((user: any) => (user.id === data.id ? data : user))
        );
      },
    });

  return { getUser, deleteUser, createUser, updateUser };
};
