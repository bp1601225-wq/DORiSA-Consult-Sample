
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import { FileText, FileSpreadsheet } from "lucide-react";



import { Reveal } from "../../PagePrimitives";
import DataTable from "../../../Components/DataGrid/DataGridTable";
import { useDocumentStore } from "../../../Zustand/DocumentZuts";
import DocumentPreviewPanel from "./PreviewDocument";

function DocumentList() {
  const { FetchDocuments, Documents } = useDocumentStore();

  const [storedDocument, setStoredDocument] = useState<any>(null);
  const [openPanel, setOpenPanel] = useState(false);

  useEffect(() => {
    FetchDocuments();
  }, [FetchDocuments]);


console.log(Documents)

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: "Document Name",
      flex: 1,
      minWidth: 200,
      renderCell: (params) => {
        const isSpreadsheet =
          params.row.mimetype?.includes("spreadsheet") ||
          params.row.mimetype?.includes("excel");

        const Icon = isSpreadsheet ? FileSpreadsheet : FileText;

        return (
          <div className="flex h-full items-center gap-2">
            <Icon size={17} className="text-slate-500" />
            <span className="text-sm font-medium text-slate-700">
              {params.row.name || params.row.originalName}
            </span>
          </div>
        );
      },
    },
    {
      field: "originalName",
      headerName: "Original File",
      flex: 1.2,
      minWidth: 220,
    },
    {
      field: "mimetype",
      headerName: "File Type",
      width: 150,
      renderCell: (params) => (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {params.row.mimetype?.split("/").pop()?.toUpperCase() || "FILE"}
        </span>
      ),
    },
    {
      field: "size",
      headerName: "File Size",
      width: 120,
      renderCell: (params) => {
        const size = params.row.size || 0;

        return (
          <span className="text-xs text-slate-600">
            {size < 1024 * 1024
              ? `${(size / 1024).toFixed(1)} KB`
              : `${(size / (1024 * 1024)).toFixed(1)} MB`}
          </span>
        );
      },
    },
    {
      field: "createdAt",
      headerName: "Date Uploaded",
      width: 150,
      renderCell: (params) => (
        <span className="text-xs text-slate-600">
          {params.row.createdAt
            ? new Date(params.row.createdAt).toLocaleDateString("en-GB")
            : "—"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#14213e]">
                <FileText size={17} />
                All Documents
              </h3>

              {/* <p className="mt-1 text-xs text-slate-500">
                {Documents.length} document records
              </p> */}
            </div>
          </div>

          <div className="p-3">
            <DataTable
              rows={Documents}
              columns={columns}
              loading={false}
              onRowClick={(params: any) => {
                setStoredDocument(params.row);
                setOpenPanel(true);
              }}
            />
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
            <p className="text-xs text-slate-500">
              DORiSA Consult · Document Management
            </p>
          </div>
        </div>
      </Reveal>

      <DocumentPreviewPanel
        open={openPanel}
        onClose={() => setOpenPanel(false)}
        document={storedDocument}
      />
    </div>
  );
}

export default DocumentList;
