
import { create } from "zustand";
import type { SpeakerProfileRecord } from "../../GlobalTypes";
import API from "../Configuration/API";
import { handleAxiosError } from "../Configuration/HandleAxiosError";
import { toast } from "sonner";
import { Speaker } from "lucide-react";

type SpeakerStore = {
  Speakers: SpeakerProfileRecord[];
  FetchSpeakers: () => Promise<void>;
  CreateSpeaker: (data: FormData) => Promise<void>;
  UpdateSpeaker: (data: any) => Promise<boolean>;
  DeleteSpeaker: (id: string) => Promise<void>;
};

export const useSpeakerStore = create<SpeakerStore>((set) => ({
  Speakers: [],

  // FETCH SPEAKERS
  FetchSpeakers: async () => {
    try {
      const response = await API.get("/dorisa-speakers");

      set({
        Speakers: response.data.data,
      });
console.log(`Response is`, response.data.data)

    } catch (error) {
      handleAxiosError(error);
    }
  },

  // CREATE SPEAKER
  CreateSpeaker: async (data) => {
    try {
      const response = await API.post("/dorisa-speakers", data);

      set((state) => ({
        Speakers: [...state.Speakers, response.data.data],
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },

  // UPDATE SPEAKER
  UpdateSpeaker: async (data) => {
    try {
      const response = await API.put(
        `/update-dorisa-speakers`,
        data
      );

      set((state) => ({
        Speakers: state.Speakers.map((speaker) =>
          speaker.id === data.id ? response.data.data : speaker
        ),
      }));

      toast.success(response.data.message);
      return true;

    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },

  // DELETE SPEAKER
  DeleteSpeaker: async (id) => {
    try {
      const response = await API.delete(`/dorisa-speakers/${id}`);

      set((state) => ({
        Speakers: state.Speakers.filter(
          (speaker) => speaker.id !== id
        ),
      }));

      toast.success(response.data.message);

    } catch (error) {
      handleAxiosError(error);
    }
  },
}));
