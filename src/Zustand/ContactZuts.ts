
import { create } from "zustand";
import type { ContactUsType } from "../../GlobalTypes";
import API from "../Configuration/API";
import { handleAxiosError } from "../Configuration/HandleAxiosError";
import { toast } from "sonner";

type ContactStore = {
  Contacts: ContactUsType[];
  FetchContacts: () => Promise<void>;
  CreateContacts: (data: ContactUsType) => Promise<boolean>;
  UpdateContact: (id: string, data: Partial<ContactUsType>) => Promise<boolean>;
  DeleteContact: (id: string) => Promise<void>;
};

export const useContactStore = create<ContactStore>((set) => ({
  Contacts: [],

  // Fetch all enquiries
  FetchContacts: async () => {
    try {
      const response = await API.get("/dorisa-contact-us");

      set({
        Contacts: response.data.data,
      });
    } catch (error) {
      handleAxiosError(error);
    }
  },

  // Create enquiry
  CreateContacts: async (data) => {
    try {
      const response = await API.post("/dorisa-contact-us", data);

      set((state) => ({
        Contacts: [...state.Contacts, response.data.data],
      }));

      toast.success(response.data.message);
      return true;
    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },

  // Update enquiry
  UpdateContact: async (id, data) => {
    try {
      const response = await API.patch(
        `/dorisa-contact-us/${id}`,
        data
      );

      set((state) => ({
        Contacts: state.Contacts.map((contact) =>
          contact.id === id ? response.data.data : contact
        ),
      }));

      toast.success(response.data.message);
      return true;
    } catch (error) {
      handleAxiosError(error);
      return false;
    }
  },

  // Delete enquiry
  DeleteContact: async (id) => {
    try {
      const response = await API.delete(
        `/dorisa-contact-us/${id}`
      );

      set((state) => ({
        Contacts: state.Contacts.filter(
          (contact) => contact.id !== id
        ),
      }));

      toast.success(response.data.message);
    } catch (error) {
      handleAxiosError(error);
    }
  },
}));
