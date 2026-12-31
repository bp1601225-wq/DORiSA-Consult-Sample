
import { create } from "zustand";
import API from "../Configuration/API";
import { handleAxiosError } from "../Configuration/HandleAxiosError";
import { toast } from "sonner";

export type DocumentType = {
  id: string;
  name: string;
  originalName: string;
  filename: string;
  path: string;
  mimetype: string;
  size: number;
  createdAt: string;
  updatedAt: string;
};

type DocumentStore = {
  Documents: DocumentType[];
  FetchDocuments: () => Promise<void>;
  CreateDocuments: (data: FormData) => Promise<boolean>;
};

export const useDocumentStore = create<DocumentStore>((set) => ({
  Documents: [],

  FetchDocuments: async () => {
    try {
      const response = await API.get("/dorisa-particulars");

      // Your API returns the array directly
      set({
        Documents: response.data,
      });

    } catch (error) {
      handleAxiosError(error);
    }
  },

  CreateDocuments: async (data) => {
    try {
      const response = await API.post(
        "/dorisa-particulars",
        data
      );

      set((state) => ({
        Documents: [
          ...state.Documents,
          ...response.data.documents,
        ],
      }));

      toast.success(response.data.message);
      return true;

    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },
}));
