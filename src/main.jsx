import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './router/Router.jsx'
import StateContext, { StateContexts } from './hooks/context/StateContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StateContext>
      <RouterProvider router={router}>
      </RouterProvider>
    </StateContext>
  </StrictMode>,
)
