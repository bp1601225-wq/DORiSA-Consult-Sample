
import axios from "axios";
import { toast } from "sonner";

export const handleAxiosError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    


    // Backend validation errors
    if (Array.isArray(data?.errors) && data.errors.length > 0) {
      data.errors.forEach((item: unknown) => {
        toast.error(
          typeof item === "string"
            ? item
            : (item as any)?.message || "Validation error"
        );
      });
      return;
    }

    // Backend message and error
    if (data?.message || data?.error) {
      toast.error(data.message || "Request failed", {
        description:
          typeof data.error === "string" ? data.error : undefined,
      });
      return;
    }

    // Backend returned another response structure
    if (typeof data === "string") {
      toast.error(data);
      return;
    }

    // Server responded without a recognised message
    if (error.response) {
      toast.error(
        `Request failed (${error.response.status})`,
        {
          description: error.response.statusText || "Server error",
        }
      );
      return;
    }

    // No response from backend
    toast.error(
      error.message || "Unable to connect to the server"
    );
    return;
  }

  toast.error(
    error instanceof Error ? error.message : "Something went wrong"
  );
};
