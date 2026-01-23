import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculateScore } from '../services/api'
import Navbar from '../components/Navbar'
import { Calculator, TrendingUp, Zap, MapPin, Users } from 'lucide-react'
import './CalculateScorePage.css'

export default function CalculateScorePage() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const [formData, setFormData] = useState({
        // Utility Bill Data
        paymentPunctuality90d: 0.85,
        accountLongevityMonths: 12,
        serviceContinuityRatio: 0.90,
        avgDelayDays: 5,

        // UPI Transaction Data
        txnVelocity30d: 20,
        incomeExpenseRatio: 1.1,
        cashFlowVolatility: 0.25,
        regularMerchantCount: 5,

        // Location Stability
        cityRetentionDays: 365,
        relocationFrequency: 0,
        residenceStabilityScore: 0.80,

        // Social Network
        coreContactCount: 10,
        networkChurnRate: 0.15,
        peerRiskCorrelation: 0.20
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: parseFloat(value) || 0
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const payload = {
                utility: {
                    paymentPunctuality90d: formData.paymentPunctuality90d,
                    accountLongevityMonths: formData.accountLongevityMonths,
                    serviceContinuityRatio: formData.serviceContinuityRatio,
                    avgDelayDays: formData.avgDelayDays
                },
                upi: {
                    txnVelocity30d: formData.txnVelocity30d,
                    incomeExpenseRatio: formData.incomeExpenseRatio,
                    cashFlowVolatility: formData.cashFlowVolatility,
                    regularMerchantCount: formData.regularMerchantCount
                },
                location: {
                    cityRetentionDays: formData.cityRetentionDays,
                    relocationFrequency: formData.relocationFrequency,
                    residenceStabilityScore: formData.residenceStabilityScore
                },
                social: {
                    coreContactCount: formData.coreContactCount,
                    networkChurnRate: formData.networkChurnRate,
                    peerRiskCorrelation: formData.peerRiskCorrelation
                }
            }

            const result = await calculateScore(payload)
            navigate('/results', { state: { score: result.trustScore, details: result } })
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to calculate score. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="calculate-page">
            <Navbar />
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div className="page-header">
                        <div className="icon-circle">
                            <Calculator size={40} color="white" />
                        </div>
                        <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '12px' }}>
                            Calculate Your TrustScore
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
                            Provide your financial and behavioral data to get your alternative credit score
                        </p>
                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Utility Bill Data */}
                        <div className="section-card">
                            <div className="section-header">
                                <Zap size={24} style={{ color: 'var(--primary)' }} />
                                <h2 className="section-title">Utility Bill Data</h2>
                            </div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Payment Punctuality (0-1)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="paymentPunctuality90d"
                                        value={formData.paymentPunctuality90d}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        max="1"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Account Longevity (Months)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="accountLongevityMonths"
                                        value={formData.accountLongevityMonths}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Service Continuity (0-1)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="serviceContinuityRatio"
                                        value={formData.serviceContinuityRatio}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        max="1"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Avg Delay Days</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="avgDelayDays"
                                        value={formData.avgDelayDays}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* UPI Transaction Data */}
                        <div className="section-card">
                            <div className="section-header">
                                <TrendingUp size={24} style={{ color: 'var(--primary)' }} />
                                <h2 className="section-title">UPI Transaction Data</h2>
                            </div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Transaction Velocity (30d)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="txnVelocity30d"
                                        value={formData.txnVelocity30d}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Income/Expense Ratio</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="incomeExpenseRatio"
                                        value={formData.incomeExpenseRatio}
                                        onChange={handleChange}
                                        step="0.1"
                                        min="0"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Cash Flow Volatility (0-1)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="cashFlowVolatility"
                                        value={formData.cashFlowVolatility}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        max="1"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Regular Merchant Count</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="regularMerchantCount"
                                        value={formData.regularMerchantCount}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Location Stability */}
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
                                        min="0"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Relocation Frequency</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="relocationFrequency"
                                        value={formData.relocationFrequency}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Residence Stability (0-1)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="residenceStabilityScore"
                                        value={formData.residenceStabilityScore}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        max="1"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Social Network */}
                        <div className="section-card">
                            <div className="section-header">
                                <Users size={24} style={{ color: 'var(--primary)' }} />
                                <h2 className="section-title">Social Network</h2>
                            </div>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Core Contact Count</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="coreContactCount"
                                        value={formData.coreContactCount}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Network Churn Rate (0-1)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="networkChurnRate"
                                        value={formData.networkChurnRate}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        max="1"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Peer Risk Correlation (0-1)</label>
                                    <input
                                        className="form-input"
                                        type="number"
                                        name="peerRiskCorrelation"
                                        value={formData.peerRiskCorrelation}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        max="1"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Calculating...' : 'Calculate TrustScore'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
