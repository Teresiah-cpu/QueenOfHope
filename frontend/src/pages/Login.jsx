
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { LockKeyhole, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function Login() {
    const { login, user, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            await login(formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Unable to log in. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <main className="page-content">Loading...</main>;
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <main className="account-page">
            <section className="account-card">
                <div className="account-heading">
                    <div className="account-icon">
                        <LockKeyhole size={28} />
                    </div>

                    <p className="account-eyebrow">WELCOME BACK</p>

                    <h1>Member Login</h1>

                    <p>
                        Sign in to access your Queen of Hope member dashboard
                        and stay connected with our community.
                    </p>
                </div>

                {error && (
                    <div className="account-error" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="account-form">
                    <label htmlFor="login-email">Email Address</label>

                    <div className="account-input-wrapper">
                        <Mail size={19} />
                        <input
                            id="login-email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <label htmlFor="login-password">Password</label>

                    <div className="account-input-wrapper">
                        <LockKeyhole size={19} />
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="account-submit"
                        disabled={submitting}
                    >
                        {submitting ? 'Signing in...' : 'Sign In'}
                        {!submitting && <ArrowRight size={19} />}
                    </button>
                </form>

                <div className="account-register">
                    <p>
                        Don't have a member account?{' '}
                        <Link to="/register">Create an account</Link>
                    </p>
                </div>

                <div className="account-security">
                    <ShieldCheck size={18} />
                    <span>Your account and personal information are protected.</span>
                </div>

                <Link to="/" className="account-home-link">
                    Back to Queen of Hope
                </Link>
            </section>
        </main>
    );
}

export default Login;
