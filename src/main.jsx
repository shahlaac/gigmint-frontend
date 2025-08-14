import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
// import { ThemeProvider, useTheme } from './ThemeContext';
import { ThemeProvider } from './ThemeContext';
import { GoogleOAuthProvider } from '@react-oauth/google';



createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter> 
    <ThemeProvider>
      <GoogleOAuthProvider clientId="317279271286-kthk2ppnubvt4e4aaartd33k0mbb4svu.apps.googleusercontent.com"> <App /></GoogleOAuthProvider>;
       
      </ThemeProvider>
   </BrowserRouter>
  </StrictMode>,
)
