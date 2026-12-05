
import { create } from "zustand";
import type { EventType } from "../../GlobalTypes";
import API from "../Configuration/API";
import { handleAxiosError } from "../Configuration/HandleAxiosError";
import { toast } from "sonner";

type EventStore = {
  Events: EventType[];
  FetchEvents: () => Promise<void>;
  CreateEvents: (data: FormData) => Promise<void>;
  UpdateEvents: (id: string, data: FormData) => Promise<boolean>;
  DeleteEvents: (id: string) => Promise<void>;
};

export const useEventStore = create<EventStore>((set) => ({
  Events: [],

  // FETCH EVENTS
  FetchEvents: async () => {
    try {
      const response = await API.get("/dorisa-events");

      set({
        Events: response.data.data,
      });

    } catch (error) {
      handleAxiosError(error);
    }
  },

  // CREATE EVENT
  CreateEvents: async (data) => {
    try {
      const response = await API.post("/dorisa-events", data);

      set((state) => ({
        Events: [...state.Events, response.data.data],
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },

  // UPDATE EVENT
  UpdateEvents: async (id, data) => {
    try {
      const response = await API.patch(
        `/dorisa-events/${id}`,
        data
      );

      set((state) => ({
        Events: state.Events.map((event) =>
          event.id === id ? response.data.data : event
        ),
      }));

      toast.success(response.data.message);
      return true;

    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },

  // DELETE EVENT
  DeleteEvents: async (id) => {
    try {
      const response = await API.delete(`/dorisa-events/${id}`);

      set((state) => ({
        Events: state.Events.filter(
          (event) => event.id !== id
        ),
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },
}));
