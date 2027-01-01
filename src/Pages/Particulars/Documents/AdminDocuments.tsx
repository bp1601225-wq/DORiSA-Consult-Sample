
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  Button,
  IconButton,
} from "@mui/material";
import {
  UploadCloud,
  FileText,
  FileSpreadsheet,
  X,
} from "lucide-react";
import { useDocumentStore } from "../../../Zustand/DocumentZuts";
useDocumentStore

export default function AddDocuments() {
  const [documents, setDocuments] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const CreateDocuments = useDocumentStore(
    (state) => state.CreateDocuments
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
    multiple: true,
    onDrop: (files) => {
      setDocuments((prev) => [...prev, ...files]);
    },
  });

  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  const formatSize = (size: number) =>
    size < 1024 * 1024
      ? `${(size / 1024).toFixed(1)} KB`
      : `${(size / (1024 * 1024)).toFixed(1)} MB`;

  const getIcon = (file: File) => {
    if (
      file.type.includes("spreadsheet") ||
      file.type.includes("excel")
    ) {
      return FileSpreadsheet;
    }

    return FileText;
  };

  // Upload to API BackEnd
  const handleUpload = async () => {
    if (!documents.length) return;

    setLoading(true);

    const formData = new FormData();

    documents.forEach((file) => {
      formData.append("documents", file);
    });

    const success = await CreateDocuments(formData);

    if (success) {
      setDocuments([]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen space-y-7 bg-white p-5 text-slate-800 sm:p-8">
      <div>
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
          Administration / Documents
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-[#071B36]">
          Add Documents
        </h1>

        <p className="mt-1.5 text-sm text-slate-500">
          Upload and manage your important documents.
        </p>
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition ${
          isDragActive
            ? "border-amber-400 bg-amber-50"
            : "border-slate-200 bg-slate-50 hover:border-amber-400 hover:bg-amber-50/30"
        }`}
      >
        <input {...getInputProps()} />

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
          <UploadCloud size={26} className="text-amber-600" />
        </div>

        <h2 className="text-sm font-semibold text-[#071B36]">
          {isDragActive
            ? "Drop your documents here"
            : "Drag and drop your documents"}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Or click to browse files
        </p>

        <p className="mt-4 text-xs text-slate-400">
          PDF, DOC, DOCX, XLS and XLSX
        </p>
      </div>

      {/* Selected Documents */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#071B36]">
            Selected Documents
          </h2>

          <span className="text-xs font-medium text-slate-400">
            {documents.length}{" "}
            {documents.length === 1 ? "file" : "files"}
          </span>
        </div>

        {documents.length === 0 ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50/50 py-10 text-center">
            <FileText
              size={25}
              className="mx-auto mb-2 text-slate-300"
            />

            <p className="text-sm text-slate-400">
              No documents selected yet.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {documents.map((document, index) => {
              const Icon = getIcon(document);

              return (
                <div
                  key={`${document.name}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                      <Icon
                        size={20}
                        className="text-amber-600"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#071B36]">
                        {document.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {formatSize(document.size)}
                      </p>
                    </div>
                  </div>

                  <IconButton
                    onClick={() => removeDocument(index)}
                    color="error"
                    size="small"
                    disabled={loading}
                    aria-label={`Remove ${document.name}`}
                  >
                    <X size={17} />
                  </IconButton>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Upload Button */}
      <div className="flex justify-end border-t border-slate-100 pt-5">
        <Button
          variant="contained"
          disabled={!documents.length || loading}
          loading={loading}
          onClick={handleUpload}
          startIcon={<UploadCloud size={17} />}
          sx={{
            bgcolor: "#071B36",
            textTransform: "none",
            fontWeight: 600,
            fontSize: "13px",
            px: 3,
            py: 1.2,
            borderRadius: "8px",
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#102b4d",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              bgcolor: "#e2e8f0",
              color: "#94a3b8",
            },
          }}
        >
          Upload Documents
        </Button>
      </div>
    </div>
  );
}
