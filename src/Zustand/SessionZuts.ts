
import { create } from "zustand";
import type { SessionType } from "../../GlobalTypes";
import API from "../Configuration/API";
import { handleAxiosError } from "../Configuration/HandleAxiosError";
import { toast } from "sonner";

type SessionStore = {
  Sessions: SessionType[];
  FetchSessions: () => Promise<void>;
  CreateSessions: (data: SessionType) => Promise<void>;
  UpdateSessions: (data: SessionType) => Promise<boolean>;
  DeleteSessions: (id: string) => Promise<void>;
};

export const useSessionStore = create<SessionStore>((set) => ({

  Sessions: [],

  // Fetch Sessions
  FetchSessions: async () => {
    try {
      const response = await API.get("/dorisa-sessions");

      set({
        Sessions: response.data.data,
      });

    } catch (error) {
      handleAxiosError(error);
    }
  },

  // Create Session
  CreateSessions: async (data) => {
    try {
      const response = await API.post("/dorisa-sessions", data);

      set((state) => ({
        Sessions: [...state.Sessions, response.data.data],
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },

  // Update Session
  UpdateSessions: async (data) => {
    try {
      const response = await API.patch(
        `/dorisa-sessions/${data.id}`,
        data
      );

      set((state) => ({
        Sessions: state.Sessions.map((session) =>
          session.id === data.id ? response.data.data : session
        ),
      }));

      toast.success(response.data.message);
      return true;

    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },

  // Delete Session
  DeleteSessions: async (id) => {
    try {
      const response = await API.delete(`/dorisa-sessions/${id}`);

      set((state) => ({
        Sessions: state.Sessions.filter(
          (session) => session.id !== id
        ),
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },
}));
