import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { TrendingUp, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react'
import './LandingPage.css'

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Navbar />

            <section className="hero">
                <div className="container">
                    <div className="hero-content fade-in">
                        <h1 className="hero-title">
                            Alternative Credit Scoring for the{' '}
                            <span className="highlight">Credit-Invisible</span>
                        </h1>
                        <p className="hero-subtitle">
                            Empowering 70% of Indians without credit history to access loans through
                            behavioral intelligence and financial stability analysis.
                        </p>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="stat-number">500M+</div>
                                <div className="stat-label">Target Users</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">₹2K-50K</div>
                                <div className="stat-label">Loan Range</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">&lt;2s</div>
                                <div className="stat-label">Get Score</div>
                            </div>
                        </div>
                        <div className="hero-actions">
                            <Link to="/calculate" className="btn btn-primary btn-lg">
                                Get Your Score Free
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="#" className="btn btn-secondary btn-lg">
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="container">
                    <h2 className="section-title">Why Trust Score?</h2>
                    <p className="section-subtitle">
                        Traditional credit scoring fails 70% of Indians. We're changing that.
                    </p>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon primary-gradient">
                                <TrendingUp size={32} />
                            </div>
                            <h3>Behavioral Scoring</h3>
                            <p>Analyzes payment habits, transaction patterns, and financial stability instead of loan history.</p>
                            <ul className="feature-list">
                                <li><CheckCircle size={16} /> Utility payment behavior</li>
                                <li><CheckCircle size={16} /> UPI transaction patterns</li>
                                <li><CheckCircle size={16} /> Location stability</li>
                            </ul>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon secondary-gradient">
                                <Shield size={32} />
                            </div>
                            <h3>Privacy-First</h3>
                            <p>Consent-driven data collection with minimal information storage. Your data, your control.</p>
                            <ul className="feature-list">
                                <li><CheckCircle size={16} /> RBI AA compliant</li>
                                <li><CheckCircle size={16} /> Encrypted storage</li>
                                <li><CheckCircle size={16} /> No raw data stored</li>
                            </ul>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon success-gradient">
                                <Zap size={32} />
                            </div>
                            <h3>Instant Results</h3>
                            <p>Get your trust score in seconds. No waiting, no hassle, fully automated scoring.</p>
                            <ul className="feature-list">
                                <li><CheckCircle size={16} /> Sub-2s calculation</li>
                                <li><CheckCircle size={16} /> Detailed breakdown</li>
                                <li><CheckCircle size={16} /> Actionable insights</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">Get your trust score in 4 simple steps</p>
                    <div className="steps">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>Enter Data</h3>
                            <p>Provide basic financial details and behavioral inputs</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>Share Data</h3>
                            <p>Consent-based data on utilities, UPI, and location</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>Get Score</h3>
                            <p>Receive your 0-100 trust score instantly with breakdown</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">4</div>
                            <h3>Access Credit</h3>
                            <p>Use score for micro-loans from ₹2K to ₹50K</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to unlock your financial potential?</h2>
                        <p>Join thousands getting access to credit they deserve</p>
                        <Link to="/calculate" className="btn btn-primary btn-lg">
                            Get Started Now
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 Trust Score. Empowering financial inclusion.</p>
                </div>
            </footer>
        </div>
    )
}

export default LandingPage
