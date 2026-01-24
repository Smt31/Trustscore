import { useLocation, useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { Award, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react'

export default function ResultsPage() {
    const location = useLocation()
    const navigate = useNavigate()
    const { score, details } = location.state || {}

    if (!score && score !== 0) {
        return (
            <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
                <Navbar />
                <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
                    <h2>No analysis results found.</h2>
                    <Link to="/calculate" className="btn btn-primary" style={{ marginTop: '20px' }}>
                        Run Analysis
                    </Link>
                </div>
            </div>
        )
    }

    const getScoreColor = (s) => {
        if (s >= 80) return '#10b981' // Green
        if (s >= 60) return '#f59e0b' // Orange
        if (s >= 40) return '#eab308' // Yellow
        return '#ef4444' // Red
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--text-main)' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
                <div className="card" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', padding: '40px' }}>

                    <div className="score-badge" style={{ marginBottom: '20px' }}>
                        <Award size={80} color={getScoreColor(score)} style={{ margin: '0 auto' }} />
                    </div>

                    <h1 style={{ fontSize: '64px', fontWeight: '800', lineHeight: 1, marginBottom: '10px', color: getScoreColor(score) }}>
                        {score}
                    </h1>
                    <div style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '30px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {details.riskBand.replace('_', ' ')}
                    </div>

                    {/* Limit Recommendation */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '20px', marginBottom: '30px' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Recommended Starting Limit</span>
                        <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--text-main)' }}>
                            ₹{details.recommendedLimitInr?.toLocaleString()}
                        </div>
                    </div>

                    {/* AI Explanation Section */}
                    <div style={{ textAlign: 'left', marginBottom: '40px' }}>
                        <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '20px' }}>
                            AI Model Explanation
                        </h3>

                        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
                            {/* Pros */}
                            <div>
                                <h4 style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <ShieldCheck size={18} /> Positive Factors
                                </h4>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
                                    {details.explanation.topFactors.map((factor, i) => (
                                        <li key={i} style={{ marginBottom: '8px', paddingLeft: '12px', borderLeft: '2px solid #10b981' }}>
                                            {factor}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Cons */}
                            <div>
                                <h4 style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                    <AlertCircle size={18} /> Risk Factors
                                </h4>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
                                    {details.explanation.concerns.map((factor, i) => (
                                        <li key={i} style={{ marginBottom: '8px', paddingLeft: '12px', borderLeft: '2px solid #ef4444' }}>
                                            {factor}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                        <button onClick={() => navigate('/calculate')} className="btn btn-secondary">
                            Run Another Simulation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
