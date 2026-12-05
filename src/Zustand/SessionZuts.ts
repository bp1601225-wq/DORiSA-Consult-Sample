
import { create } from "zustand";
import type { SessionType } from "../../GlobalTypes";
import API from "../Configuration/API";

type SessionStore = {
  Sessions: SessionType[];
  CreateSessions: (data: SessionType) => Promise<void>;
  UpdateSessions: (data: SessionType) => Promise<boolean>;
  DeleteSessions: (id: string) => Promise<void>;
};

export const useSessionStore = create<SessionStore>((set) => ({
  Sessions: [],

  CreateSessions: async (data) => {
    try {
      const response = await API.post("/dorisa-sessions", data);

      set((state) => ({
        Sessions: [...state.Sessions, response.data.data],
      }));
    } catch (error) {
      console.error(error);
    }
  },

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

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  },

  DeleteSessions: async (id) => {
    try {
      await API.delete(`/dorisa-sessions/${id}`);

      set((state) => ({
        Sessions: state.Sessions.filter(
          (session) => session.id !== id
        ),
      }));
    } catch (error) {
      console.error(error);
    }
  },
}));
