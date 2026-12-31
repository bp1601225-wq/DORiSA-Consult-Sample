


import { useEffect, useState } from "react";
import { Save, UserRound, Mail, ShieldCheck, Hand } from "lucide-react";
import RightPanel from "../../../../Components/RightPanel/RightPanel";
import { Button } from "@mui/material";
import { handleAxiosError } from "../../../../Configuration/HandleAxiosError";
import { useUserStore } from "../../../../Zustand/UsersZuts";

interface AdminUserPanelProps {
  open: boolean;
  onClose: () => void;
  user: any;
//   onSave: (user: any) => void | Promise<void>;
}

function AdminUserPanel({
  open,
  onClose,
  user,
//   onSave,
}: AdminUserPanelProps) {


  const {UpdateUser} = useUserStore()

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    role: "USER",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        id: user.id,
        name: user.name || "",
        email: user.email || "",
        role: user.role || "USER",
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {


    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  async function HandleSubmit(){

    try {
      setLoading(true)

console.log(`form data is`, formData)
await UpdateUser(formData)

    } catch (error){
      handleAxiosError(error)
    } finally {
      setLoading(false)
    }

  }



  return (
    <RightPanel open={open} onClose={onClose}>
      <div className="flex h-full flex-col">

        {/* HEADER */}
        <div className="border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <UserRound size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-[#14213e]">
                Edit User
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                View and manage user information.
              </p>
            </div>
          </div>
        </div>

        {/* USER PREVIEW */}
        <div className="my-6 rounded-lg border border-slate-100 bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14213e] text-sm font-bold text-white">
              {formData.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#14213e]">
                {formData.name || "User Name"}
              </p>

              <p className="truncate text-xs text-slate-500">
                {formData.email || "User email"}
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form  className="flex flex-1 flex-col">

          <div className="grid 
          lg:grid-cols-2
          grid-cols-1 space-y-5">

            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#14213e]">
                <UserRound size={14} />
                Full Name
              </label>

              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-amber-600"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#14213e]">
                <Mail size={14} />
                Email Address
              </label>

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-amber-600"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#14213e]">
                <ShieldCheck size={14} />
                User Role
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-amber-600"
              >
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

          </div>

          {/* FOOTER */}
        {/* FOOTER */}
<div className="mt-8 flex justify-end gap-3 border-t border-slate-100 pt-5">

  <Button
    variant="outlined"
    onClick={onClose}
    sx={{
      textTransform: "none",
      borderColor: "#cbd5e1",
      color: "#475569",
      px: 3,
    }}
  >
    Cancel
  </Button>

  <Button
    // type="submit"
    onClick={HandleSubmit}
    variant="contained"
    disabled={loading}
    startIcon={<Save size={16} />}
    sx={{
      textTransform: "none",
      backgroundColor: "#14213e",
      px: 3,
      "&:hover": {
        backgroundColor: "#d97706",
      },
    }}
  >
    {loading ? "Saving..." : "Save Changes"}
  </Button>

</div>
        </form>
      </div>
    </RightPanel>
  );
}

export default AdminUserPanel;
