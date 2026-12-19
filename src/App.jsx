import { MotionConfig } from 'motion/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from 'react-router-dom'
import router from './app/router'
import queryClient from './app/queryClient'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider><MotionConfig reducedMotion="user">
          <RouterProvider router={router} />
          <Toaster position="top-right" toastOptions={{ className: 'inventory-toast', duration: 4200 }} />
      </MotionConfig></AuthProvider>
    </QueryClientProvider>
  )
}

export default App
