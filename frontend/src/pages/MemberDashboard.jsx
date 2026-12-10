
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    LogOut,
    Users,
    HeartHandshake,
    HandHeart,
    CalendarDays,
    Clock,
    MapPinned,
    CalendarCheck,
    RefreshCw,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../utils/api';

function formatDate(value) {
    if (!value) return 'Date to be confirmed';

    return new Date(value).toLocaleDateString('en-KE', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function formatTime(value) {
    if (!value) return '';

    return new Date(`1970-01-01T${value}`).toLocaleTimeString('en-KE', {
        hour: 'numeric',
        minute: '2-digit',
    });
}

function EmptyState({ message }) {
    return (
        <div className="dashboard-empty">
            <p>{message}</p>
        </div>
    );
}

function MemberDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [loggingOut, setLoggingOut] = useState(false);

    const loadDashboard = async () => {
        setLoading(true);
        setError('');

        try {
            const data = await apiRequest('/api/accounts/dashboard/');
            setDashboard(data);
        } catch (err) {
            setError(err.message || 'Unable to load your dashboard.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    const handleLogout = async () => {
        setLoggingOut(true);

        try {
            await logout();
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Unable to log out. Please try again.');
            setLoggingOut(false);
        }
    };

    if (loading) {
        return (
            <main className="member-dashboard">
                <div className="dashboard-loading">
                    <RefreshCw size={25} className="dashboard-spinner" />
                    <p>Loading your member dashboard...</p>
                </div>
            </main>
        );
    }

    if (error && !dashboard) {
        return (
            <main className="member-dashboard">
                <div className="dashboard-error">
                    <h2>Unable to load your dashboard</h2>
                    <p>{error}</p>
                    <button onClick={loadDashboard}>
                        Try Again
                    </button>
                </div>
            </main>
        );
    }

    const profile = dashboard?.user || user;

    return (
        <main className="member-dashboard">
            <section className="dashboard-welcome">
                <div>
                    <p className="dashboard-eyebrow">MEMBER PORTAL</p>
                    <h1>
                        Welcome, {profile?.full_name?.split(' ')[0] || 'Member'}
                    </h1>
                    <p>
                        Your Queen of Hope community journey, all in one place.
                    </p>
                </div>

                <button
                    type="button"
                    className="dashboard-logout"
                    onClick={handleLogout}
                    disabled={loggingOut}
                >
                    <LogOut size={18} />
                    {loggingOut ? 'Signing out...' : 'Log Out'}
                </button>
            </section>

            {error && (
                <div className="dashboard-error-message" role="alert">
                    {error}
                </div>
            )}

            <section className="dashboard-profile">
                <div className="dashboard-section-heading">
                    <UserRound size={22} />
                    <h2>My Profile</h2>
                </div>

                <div className="dashboard-profile-details">
                    <div>
                        <UserRound size={19} />
                        <span>
                            <strong>Full Name</strong>
                            {profile?.full_name || 'Not provided'}
                        </span>
                    </div>

                    <div>
                        <Mail size={19} />
                        <span>
                            <strong>Email Address</strong>
                            {profile?.email || 'Not provided'}
                        </span>
                    </div>

                    <div>
                        <Phone size={19} />
                        <span>
                            <strong>Phone Number</strong>
                            {profile?.phone || 'Not provided'}
                        </span>
                    </div>

                    <div>
                        <MapPin size={19} />
                        <span>
                            <strong>Location</strong>
                            {profile?.location || 'Not provided'}
                        </span>
                    </div>
                </div>
            </section>

            <section className="dashboard-activity">
                <div className="dashboard-section-heading">
                    <Users size={22} />
                    <h2>My Applications</h2>
                </div>

                <div className="dashboard-grid">
                    <article className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <Users size={23} />
                        </div>
                        <h3>Membership Applications</h3>

                        {dashboard?.membership_applications?.length ? (
                            <ul className="dashboard-record-list">
                                {dashboard.membership_applications.map((item) => (
                                    <li key={item.id}>
                                        <strong>{item.interest}</strong>
                                        <span>
                                            Submitted {formatDate(item.created_at)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="You have not submitted a membership application yet." />
                        )}

                        <Link to="/join" className="dashboard-card-link">
                            Explore Membership
                        </Link>
                    </article>

                    <article className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <HeartHandshake size={23} />
                        </div>
                        <h3>Volunteer Applications</h3>

                        {dashboard?.volunteer_applications?.length ? (
                            <ul className="dashboard-record-list">
                                {dashboard.volunteer_applications.map((item) => (
                                    <li key={item.id}>
                                        <strong>{item.area}</strong>
                                        <span>
                                            Availability: {item.availability}
                                        </span>
                                        <span>
                                            Submitted {formatDate(item.created_at)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="You have not submitted a volunteer application yet." />
                        )}

                        <Link to="/volunteer" className="dashboard-card-link">
                            Become a Volunteer
                        </Link>
                    </article>

                    <article className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <HandHeart size={23} />
                        </div>
                        <h3>My Support Requests</h3>

                        {dashboard?.support_requests?.length ? (
                            <ul className="dashboard-record-list">
                                {dashboard.support_requests.map((item) => (
                                    <li key={item.id}>
                                        <strong>{item.support_type}</strong>
                                        <span>
                                            Submitted {formatDate(item.created_at)}
                                        </span>
                                        <p>{item.message}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="You have not submitted a support request." />
                        )}

                        <Link to="/get-help" className="dashboard-card-link">
                            Request Support
                        </Link>
                    </article>
                </div>
            </section>

            <section className="dashboard-upcoming">
                <div className="dashboard-section-heading">
                    <CalendarDays size={22} />
                    <h2>Upcoming Events</h2>
                </div>

                {dashboard?.upcoming_events?.length ? (
                    <div className="dashboard-grid">
                        {dashboard.upcoming_events.map((event) => (
                            <article className="dashboard-card" key={event.id}>
                                <div className="dashboard-card-icon">
                                    <CalendarCheck size={23} />
                                </div>
                                <h3>{event.title}</h3>
                                <p>{event.description}</p>

                                <div className="dashboard-event-detail">
                                    <CalendarDays size={17} />
                                    {formatDate(event.date)}
                                </div>

                                {event.time && (
                                    <div className="dashboard-event-detail">
                                        <Clock size={17} />
                                        {formatTime(event.time)}
                                    </div>
                                )}

                                {event.location && (
                                    <div className="dashboard-event-detail">
                                        <MapPinned size={17} />
                                        {event.location}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                ) : (
                    <EmptyState message="There are currently no upcoming events listed." />
                )}
            </section>

            <section className="dashboard-upcoming">
                <div className="dashboard-section-heading">
                    <Users size={22} />
                    <h2>Upcoming Meetings</h2>
                </div>

                {dashboard?.upcoming_meetings?.length ? (
                    <div className="dashboard-grid">
                        {dashboard.upcoming_meetings.map((meeting) => (
                            <article className="dashboard-card" key={meeting.id}>
                                <div className="dashboard-card-icon">
                                    <CalendarCheck size={23} />
                                </div>
                                <h3>{meeting.title}</h3>

                                <div className="dashboard-event-detail">
                                    <CalendarDays size={17} />
                                    {formatDate(meeting.date)}
                                </div>

                                {meeting.time && (
                                    <div className="dashboard-event-detail">
                                        <Clock size={17} />
                                        {formatTime(meeting.time)}
                                    </div>
                                )}

                                <div className="dashboard-event-detail">
                                    <MapPinned size={17} />
                                    {meeting.venue}
                                </div>

                                {meeting.attendance_information && (
                                    <p>{meeting.attendance_information}</p>
                                )}
                            </article>
                        ))}
                    </div>
                ) : (
                    <EmptyState message="There are currently no upcoming meetings listed." />
                )}
            </section>

            <section className="dashboard-footer-note">
                <HeartHandshake size={25} />
                <div>
                    <h3>Growing Together in Hope</h3>
                    <p>
                        Thank you for being part of Queen of Hope.
                        Together, we empower women, restore hope and transform lives.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default MemberDashboard;
