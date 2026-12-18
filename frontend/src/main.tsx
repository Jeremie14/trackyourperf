/*
* \brief Make the connections(link) between the pages
* */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import WelcomePage from './pages/WelcomePage.tsx'
import Login from './pages/login.tsx'
import DashBoard from './pages/DashBoard.tsx'

import './index.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<WelcomePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<DashBoard />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
)
