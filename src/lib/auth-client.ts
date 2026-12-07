import { createAuthClient } from 'better-auth/react'

export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  
  basePath: '/dorisa-auth',


  // fetchOptions: {
  //   credentials: 'include',
  //   onError: (error) => {
  //     console.log('Auth error:', error.error.message)
  //   },
    
  // },
})

export const isAdminUser = (user: any) => user?.role === 'ADMIN'