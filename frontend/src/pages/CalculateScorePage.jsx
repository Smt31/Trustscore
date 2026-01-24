import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculateScore } from '../services/api'
import Navbar from '../components/Navbar'
import { Calculator, Zap, TrendingUp, MapPin } from 'lucide-react'
import './CalculateScorePage.css'

export default function CalculateScorePage() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [statusText, setStatusText] = useState('')
    const [error, setError] = useState('')

    const [formData, setFormData] = useState({
        utilityIdElectricity: 'ELEC-8821',
        utilityIdWater: 'WATER-9920',
        utilityIdTelecom: 'TELCO-4412',
        upiId: 'user@bank',
        cityRetentionDays: 365,
        relocationFrequency: 0
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        setStatusText('Connecting to TrustScore AI...')

        try {
            // Simulate AI Processing steps for UX
            setTimeout(() => setStatusText('Simulating behavioral history...'), 800)
            setTimeout(() => setStatusText('Extracting ML features...'), 1600)
            setTimeout(() => setStatusText('Running XGBoost Inference...'), 2400)

            const payload = {
                utilityIdElectricity: formData.utilityIdElectricity,
                utilityIdWater: formData.utilityIdWater,
                utilityIdTelecom: formData.utilityIdTelecom,
                upiId: formData.upiId,
                cityRetentionDays: parseInt(formData.cityRetentionDays),
                relocationFrequency: parseInt(formData.relocationFrequency)
            }

            // Actual API call
            const result = await calculateScore(payload)

            // Wait a bit to show the last status
            setTimeout(() => {
                navigate('/results', { state: { score: result.trustScore, details: result } })
            }, 3000)

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to calculate score. Please try again.')
            setLoading(false)
        }
    }

    return (
        <div className="calculate-page">
            <Navbar />
            <div className="container">
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="page-header">
                        <div className="icon-circle">
                            <Calculator size={40} color="white" />
                        </div>
                        <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '12px' }}>
                            TrustScore AI Engine
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                            Enter your digital footprint identifiers. Our ML model will simulate your history and predict your creditworthiness.
                        </p>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        {/* Identifiers Section */}
                        <div className="section-card">
                            <div className="section-header">
                                <Zap size={24} style={{ color: 'var(--primary)' }} />
                                <h2 className="section-title">Digital Identifiers</h2>
                            </div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Electricity Consumer ID (Seed)</label>
                                    <input
                                        className="form-input"
                                        type="text"
                                        name="utilityIdElectricity"
                                        value={formData.utilityIdElectricity}
                                        onChange={handleChange}
                                        required
                                        placeholder="ELEC-XXXX"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Water Consumer ID (Seed)</label>
                                    <input
                                        className="form-input"
                                        type="text"
                                        name="utilityIdWater"
                                        value={formData.utilityIdWater}
                                        onChange={handleChange}
                                        required
                                        placeholder="WATER-XXXX"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Telecom/ISP ID (Seed)</label>
                                    <input
                                        className="form-input"
                                        type="text"
                                        name="utilityIdTelecom"
                                        value={formData.utilityIdTelecom}
                                        onChange={handleChange}
                                        required
                                        placeholder="TELCO-XXXX"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">UPI Handle (Seed)</label>
                                    <input
                                        className="form-input"
                                        type="text"
                                        name="upiId"
                                        value={formData.upiId}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g. name@okicici"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Location Data */}
                        <div className="section-card">
                            <div className="section-header">
                                <MapPin size={24} style={{ color: 'var(--primary)' }} />
                                <h2 className="section-title">Location Stability</h2>
                            </div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">City Retention (Days)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="cityRetentionDays"
                                        value={formData.cityRetentionDays}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Relocation Frequency (Last 3 yrs)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="relocationFrequency"
                                        value={formData.relocationFrequency}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="submit-btn" disabled={loading}>
                            {loading ? statusText : 'Run AI Analysis'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
