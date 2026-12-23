
import { useEffect, useState } from "react";

type NetworkStatusType = "online" | "offline" | "slow";

export default function NetworkStatus() {
  const [status, setStatus] = useState<NetworkStatusType>("online");

  useEffect(() => {
    const connection = (
      navigator as Navigator & {
        connection?: {
          effectiveType?: string;
          saveData?: boolean;
          addEventListener: (event: string, callback: () => void) => void;
          removeEventListener: (event: string, callback: () => void) => void;
        };
      }
    ).connection;

    const checkNetwork = () => {
      if (!navigator.onLine) {
        setStatus("offline");
        return;
      }

      setStatus(
        connection?.effectiveType === "2g" ||
        connection?.effectiveType === "slow-2g" ||
        connection?.saveData
          ? "slow"
          : "online"
      );
    };

    checkNetwork();

    window.addEventListener("online", checkNetwork);
    window.addEventListener("offline", checkNetwork);
    connection?.addEventListener("change", checkNetwork);

    return () => {
      window.removeEventListener("online", checkNetwork);
      window.removeEventListener("offline", checkNetwork);
      connection?.removeEventListener("change", checkNetwork);
    };
  }, []);

  if (status === "online") return null;

  return (
    <div
      className={`fixed bottom-4 left-1/2 z-[9999] -translate-x-1/2 rounded-lg px-5 py-3 text-sm font-medium text-white shadow-lg ${
        status === "offline" ? "bg-red-600" : "bg-amber-600"
      }`}
    >
      {status === "offline"
        ? "You are offline. Check your internet connection."
        : "Slow network detected. Loading may take longer."}
    </div>
  );
}
