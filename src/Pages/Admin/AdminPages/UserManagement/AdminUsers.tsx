
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, Box, Button } from '@mui/material'
import { UserPlus, X } from 'lucide-react'
import { Reveal } from '../../../PagePrimitives'
import { inputClass, labelClass } from '../utils'
import { useUserStore } from '../../../../Zustand/UsersZuts'
import AdminUserList from './AdminUserList'



type UserFormData = {
  name: string
  email: string
  password: string
  role: 'USER' | 'ADMIN'
}

function AdminUsers() {
  const [open, setOpen] = useState(false)

const {CreateUsers, Users} = useUserStore()

  const {
    register,
    handleSubmit,
    reset,
    formState:{errors, isSubmitting}
  } = useForm<UserFormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'USER',
    },
  })

  const onSubmit = async (data: UserFormData) => {
    // console.log(data)

    
await CreateUsers(data)

    // Connect your create user API here later.

    reset()
    setOpen(false)
  }

  return (
    <main className="min-h-screen p-3">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="rounded-lg border-l-4 border-amber-600 p-2 text-sm font-medium text-gray-700">
            Manage list of users
          </p>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-700"
          >
            <UserPlus size={17} />
            Add User
          </button>
        </div>

        <hr className="mt-3 border-gray-200" />

        <div className="mt-4">
          <span className="text-sm font-medium text-gray-700">
            Total Users: {Users.length}
          </span>
        </div>

        <div className="mt-5">
          {/* <div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-gray-200 bg-white">
            <p className="font-medium text-gray-700">
              Table Coming Soon
            </p>
            <p className="mt-1 text-sm text-gray-400">
              User records will appear here.
            </p>
          </div> */}

<AdminUserList />

        </div>
      </Reveal>

      {/* ADD USER MODAL */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: '92%', sm: 460 },
            bgcolor: '#FFFFFF',
            borderRadius: '16px',
            p: { xs: 3, sm: 4 },
            outline: 'none',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 24px 70px rgba(0,0,0,0.16)',
          }}
        >
          <div className="mb-8 flex items-start justify-between">
            <div>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <UserPlus size={20} />
              </div>

              <h2 className="text-xl font-semibold tracking-tight text-black">
                Add new user
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Create a new account for DORiSA Consult.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-black"
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-5">
  <div>
    <label className={labelClass}>Full name</label>
    <input
      type="text"
      placeholder="Enter full name"
      className={inputClass}
      {...register('name', { required: 'Full name is required' })}
    />
    {errors.name && (
      <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
    )}
  </div>

  <div>
    <label className={labelClass}>Email address</label>
    <input
      type="email"
      placeholder="name@example.com"
      className={inputClass}
      {...register('email', {
        required: 'Email address is required',
      })}
    />
    {errors.email && (
      <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
    )}
  </div>

  <div>
    <label className={labelClass}>Password</label>
    <input
      type="password"
      placeholder="Create a password"
      className={inputClass}
      {...register('password', {
        required: 'Password is required',
        minLength: {
          value: 8,
          message: 'Password must be at least 8 characters',
        },
      })}
    />
    {errors.password && (
      <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
    )}
  </div>

  <div>
    <label className={labelClass}>Account role</label>
    <select
      className={inputClass}
      {...register('role')}
    >
      <option value="USER">Regular User</option>
      <option value="ADMIN">Administrator</option>
    </select>
  </div>
</div>

          <div className="mt-8 flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
            >
              Cancel
            </button>

<Button
  type="submit"
  variant="outlined"
  sx={{
    textTransform: 'none',
      bgcolor: '#1D3157',

    color: '#FFFFFF',
    fontWeight: 600,
    boxShadow: 'none',
    '&:hover': {
      bgcolor: '#173875',
      boxShadow: 'none',
    },
  }}
>

    {isSubmitting ? "Creating ...." : "Create User"}
</Button>

          </div>
        </Box>
      </Modal>
    </main>
  )
}

export default AdminUsers
