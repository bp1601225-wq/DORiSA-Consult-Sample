
import { motion } from "framer-motion";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@mui/material";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-lg text-center"
      >
        <motion.div
          initial={{ scale: 0.7, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100"
        >
          <SearchX size={38} className="text-slate-500" />
        </motion.div>

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
          Page not found
        </p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="text-8xl font-black tracking-tight text-[#071B36]"
        >
          404
        </motion.h1>

        <h2 className="mt-4 text-2xl font-bold text-slate-800">
          Oops! You've lost your way.
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
          The page you're looking for doesn't exist, may have been moved,
          or is temporarily unavailable.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            component={Link}
            to="/"
            variant="contained"
            startIcon={<Home size={17} />}
            sx={{
              bgcolor: "#ec840d",
              textTransform: "none",
              borderRadius: "8px",
              px: 3,
              py: 1.3,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#d48a36",
                boxShadow: "none",
              },
            }}
          >
            Back to Home
          </Button>

          <Button
            onClick={() => window.history.back()}
            variant="outlined"
            startIcon={<ArrowLeft size={17} />}
            sx={{
              color: "#475569",
              borderColor: "#e2e8f0",
              textTransform: "none",
              borderRadius: "8px",
              px: 3,
              py: 1.3,
              fontWeight: 600,
              "&:hover": {
                bgcolor: "#f8fafc",
                borderColor: "#cbd5e1",
              },
            }}
          >
            Go Back
          </Button>
        </div>

        <p className="mt-12 text-xs font-medium tracking-wide text-slate-400">
          DORiSA CONSULT
        </p>
      </motion.div>
    </div>
  );
}

export default NotFound;

