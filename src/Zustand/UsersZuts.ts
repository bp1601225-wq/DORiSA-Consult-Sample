
import { create } from "zustand";
import type { UserType } from "../../GlobalTypes";
import API from "../Configuration/API";
import { handleAxiosError } from "../Configuration/HandleAxiosError";
import { toast } from "sonner";

type UserStore = {
  Users: UserType[];
  FetchUsers: () => Promise<void>;
  CreateUsers: (data: UserType) => Promise<void>;
  UpdateUser: ( data: UserType) => Promise<boolean>;
  DeleteUser: (id: string) => Promise<void>;
};

export const useUserStore = create<UserStore>((set) => ({
  Users: [],

  // FETCH USERS
  FetchUsers: async () => {
    try {
      const response = await API.get("/dorisa-users");

      set({
        Users: response.data.data,
      });

    } catch (error) {
      handleAxiosError(error);
    }
  },

CreateUsers: async (data) => {
  try {
    const response = await API.post("/dorisa-users", data);

    set((state) => ({
      Users: [...state.Users, response.data.data],
    }));

    toast.success(response.data.message);
  } catch (error) {
    handleAxiosError(error);
  }
},
  // UPDATE USER
  UpdateUser: async (data) => {
    try {
      const response = await API.patch(
        `/dorisa-users`,
        data
      );

      set((state) => ({
        Users: state.Users.map((user) =>
          user.id === data.id ? response.data.data : user
        ),
      }));

      toast.success(response.data.message);
      return true;

    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },

  // DELETE USER
  DeleteUser: async (id) => {
    try {
      const response = await API.delete(`/dorisa-users/${id}`);

      set((state) => ({
        Users: state.Users.filter(
          (user) => user.id !== id
        ),
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },
}));
