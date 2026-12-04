import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { storageService } from './services/storageService.js'
import { AuthViewModelProvider } from './viewmodels/AuthViewModel.jsx'
import './styles.css'

storageService.init()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthViewModelProvider>
        <App />
      </AuthViewModelProvider>
    </BrowserRouter>
  </StrictMode>,
)
