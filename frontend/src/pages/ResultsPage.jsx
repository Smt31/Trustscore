import { useLocation, useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { Award, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react'

export default function ResultsPage() {
    const location = useLocation()
    const navigate = useNavigate()
    const { score, details } = location.state || {}

    if (!score) {
        return (
            <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
                <Navbar />
                <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
                    <h2>No score result found.</h2>
                    <Link to="/calculate" className="btn btn-primary" style={{ marginTop: '20px' }}>
                        Calculate Score
                    </Link>
                </div>
            </div>
        )
    }

    const getScoreColor = (s) => {
        if (s >= 80) return '#10b981'
        if (s >= 60) return '#f59e0b'
        if (s >= 40) return '#eab308'
        return '#ef4444'
    }

    const getScoreLabel = (s) => {
        if (s >= 80) return 'Excellent'
        if (s >= 60) return 'Good'
        if (s >= 40) return 'Fair'
        return 'Needs Improvement'
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--text-main)' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '48px 24px' }}>
                    <div style={{ marginBottom: '24px' }}>
                        <Award size={64} color={getScoreColor(score)} style={{ margin: '0 auto' }} />
                    </div>

                    <h1 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '8px', color: getScoreColor(score) }}>
                        {score}
                    </h1>
                    <div style={{ fontSize: '24px', fontWeight: '600', marginBottom: '32px', color: 'var(--text-secondary)' }}>
                        {getScoreLabel(score)}
                    </div>

                    <div style={{ display: 'grid', gap: '16px', textAlign: 'left', marginBottom: '40px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px' }}>
                            <h3 style={{ fontSize: '16px', marginBottom: '4px', color: 'var(--primary)' }}>Credit Possibility</h3>
                            <p style={{ fontSize: '14px', margin: 0 }}>High likelihood of approval for loans up to ₹50,000.</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px' }}>
                            <h3 style={{ fontSize: '16px', marginBottom: '4px', color: 'var(--success)' }}>Strengths</h3>
                            <p style={{ fontSize: '14px', margin: 0 }}>Consistent utility payments and stable location.</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                        <button onClick={() => navigate('/calculate')} className="btn btn-secondary">
                            Recalculate
                        </button>
                        <button className="btn btn-primary">
                            Apply for Loan <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
