
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    LockKeyhole,
    ArrowRight,
    UserPlus,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

function Register() {
    const { register, user, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        phone: '',
        location: '',
        password: '',
        confirm_password: '',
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
            await register(formData);
            navigate('/dashboard');
        } catch (err) {
            setError(
                Array.isArray(err.message)
                    ? err.message.join(' ')
                    : err.message || 'Unable to create your account. Please try again.'
            );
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
            <section className="account-card register-card">
                <div className="account-heading">
                    <div className="account-icon">
                        <UserPlus size={28} />
                    </div>

                    <p className="account-eyebrow">BECOME A MEMBER</p>

                    <h1>Create Your Account</h1>

                    <p>
                        Join the Queen of Hope community and access your
                        personal member dashboard.
                    </p>
                </div>

                {error && (
                    <div className="account-error" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="account-form">
                    <label htmlFor="register-name">Full Name</label>

                    <div className="account-input-wrapper">
                        <UserRound size={19} />
                        <input
                            id="register-name"
                            type="text"
                            name="full_name"
                            placeholder="Enter your full name"
                            value={formData.full_name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                        />
                    </div>

                    <label htmlFor="register-email">Email Address</label>

                    <div className="account-input-wrapper">
                        <Mail size={19} />
                        <input
                            id="register-email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <label htmlFor="register-phone">Phone Number</label>

                    <div className="account-input-wrapper">
                        <Phone size={19} />
                        <input
                            id="register-phone"
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            autoComplete="tel"
                        />
                    </div>

                    <label htmlFor="register-location">Location</label>

                    <div className="account-input-wrapper">
                        <MapPin size={19} />
                        <input
                            id="register-location"
                            type="text"
                            name="location"
                            placeholder="Town or county"
                            value={formData.location}
                            onChange={handleChange}
                            autoComplete="address-level2"
                        />
                    </div>

                    <label htmlFor="register-password">Password</label>

                    <div className="account-input-wrapper">
                        <LockKeyhole size={19} />
                        <input
                            id="register-password"
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <label htmlFor="register-confirm-password">
                        Confirm Password
                    </label>

                    <div className="account-input-wrapper">
                        <LockKeyhole size={19} />
                        <input
                            id="register-confirm-password"
                            type="password"
                            name="confirm_password"
                            placeholder="Confirm your password"
                            value={formData.confirm_password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="account-submit"
                        disabled={submitting}
                    >
                        {submitting ? 'Creating account...' : 'Create Account'}
                        {!submitting && <ArrowRight size={19} />}
                    </button>
                </form>

                <div className="account-register">
                    <p>
                        Already have an account?{' '}
                        <Link to="/login">Sign in</Link>
                    </p>
                </div>

                <Link to="/" className="account-home-link">
                    Back to Queen of Hope
                </Link>
            </section>
        </main>
    );
}

export default Register;
