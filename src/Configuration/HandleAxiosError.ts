
import axios from "axios";
import { toast } from "sonner";

export const handleAxiosError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (Array.isArray(data?.errors)) {
      data.errors.forEach((message: string) => {
        toast.error(message);
      });
      return;
    }

    if (data?.message) {
      toast.error(data.message, {
        description: data.error || undefined,
      });
      return;
    }
  }

  toast.error(
    error instanceof Error ? error.message : "Something went wrong"
  );
};
