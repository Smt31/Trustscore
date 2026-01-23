import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import CalculateScorePage from './pages/CalculateScorePage'
import ResultsPage from './pages/ResultsPage'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            {/* TrustScore App Routes - Public Access */}
            <Routes>
                <Route path="/" element={<LandingPage />} />

                {/* Direct access to functionality */}
                <Route path="/calculate" element={<CalculateScorePage />} />
                <Route path="/results" element={<ResultsPage />} />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
