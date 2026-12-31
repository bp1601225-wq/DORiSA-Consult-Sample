
import {
  Dialog,
  DialogContent,
  IconButton,
  Button,
} from "@mui/material";

import {
  X,
  Download,
  FileText,
} from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  document: any;
};

export default function DocumentPreviewPanel({
  open,
  onClose,
  document,
}: Props) {
  if (!document) return null;

  // Adjust this URL to match your actual backend file-serving route.
  const fileUrl = document.url
    ? document.url
    : document.path
      ? `${import.meta.env.VITE_API_URL}/${document.path.replace(/\\/g, "/").replace(/^\/+/, "")}`
      : "";

  const isPDF = document.mimetype === "application/pdf";

  const isImage = document.mimetype?.startsWith("image/");

  const handleDownload = () => {
    if (!fileUrl) return;

    const link = window.document.createElement("a");
    link.href = fileUrl;
    link.download = document.originalName || document.filename;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="lg"
    
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <div className="flex items-center gap-3">
          <FileText size={20} className="text-slate-600" />

          <div>
            <h3 className="text-sm font-bold text-[#14213e]">
              {document.name || document.originalName}
            </h3>

            <p className="text-xs text-slate-500">
              {document.originalName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={handleDownload}
            disabled={!fileUrl}
            size="small"
            startIcon={<Download size={15} />}
            sx={{
              textTransform: "none",
              color: "#14213e",
            }}
          >
            Download
          </Button>

          <IconButton onClick={onClose} size="small">
            <X size={19} />
          </IconButton>
        </div>
      </div>

      <DialogContent
        sx={{
          p: 0,
          bgcolor: "#f8fafc",
          overflow: "auto",
        }}
      >
        {isPDF && fileUrl ? (
          <iframe
            src={fileUrl}
            title={document.originalName}
            className="h-full min-h-[70vh] w-full border-0"
          />
        ) : isImage && fileUrl ? (
          <div className="flex min-h-[70vh] items-center justify-center p-5">
            <img
              src={fileUrl}
              alt={document.originalName}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </div>
        ) : (
          <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 p-6 text-center">
            <FileText size={45} className="text-slate-400" />

            <h3 className="text-sm font-semibold text-slate-700">
              Preview not available
            </h3>

            <p className="max-w-sm text-xs text-slate-500">
              This document format cannot currently be previewed directly.
              Download the original file to open it.
            </p>

            <Button
              variant="contained"
              onClick={handleDownload}
              disabled={!fileUrl}
              startIcon={<Download size={16} />}
              sx={{
                mt: 1,
                bgcolor: "#071B36",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#102b4d",
                  boxShadow: "none",
                },
              }}
            >
              Download Document
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
