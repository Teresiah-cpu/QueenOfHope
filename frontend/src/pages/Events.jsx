
import { useEffect, useState } from 'react';

import {
    CalendarDays,
    MapPin,
    Clock,
    ArrowRight,
    Heart,
    Sparkles
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Events.css';

function Events() {
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch(
                    'https://queen-of-hope-backend.onrender.com/api/events/'
                );

                if (!response.ok) {
                    throw new Error('Unable to load events.');
                }

                const data = await response.json();

                setUpcomingEvents(data);

            } catch (error) {
                console.error('Error fetching events:', error);
                setError('Events are currently unavailable. Please try again later.');

            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const formatEventDate = (date) => {
        if (!date) {
            return 'To Be Announced';
        }

        return new Date(`${date}T00:00:00`).toLocaleDateString(
            'en-KE',
            {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }
        );
    };

    const formatEventTime = (time) => {
        if (!time) {
            return 'To Be Announced';
        }

        const [hours, minutes] = time.split(':');

        const eventTime = new Date();
        eventTime.setHours(Number(hours), Number(minutes), 0, 0);

        return eventTime.toLocaleTimeString('en-KE', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <main className="events-page">

            {/* HERO */}
            <section className="events-hero">
                <div className="events-hero-container">

                    <div className="events-hero-content">
                        <span className="eyebrow">
                            CONNECT AND PARTICIPATE
                        </span>

                        <h1>
                            Moments That
                            <span> Bring Us Together.</span>
                        </h1>

                        <p>
                            Bringing women and communities together
                            through meaningful gatherings, awareness
                            and opportunities for growth.
                        </p>

                        <div className="events-hero-actions">
                            <a href="#upcoming-events" className="button-royal">
                                Explore Upcoming Events
                                <ArrowRight size={17} />
                            </a>

                            <span className="events-hero-note">
                                <Heart size={16} />
                                Building connections. Inspiring hope.
                            </span>
                        </div>
                    </div>

                    <div className="events-hero-visual">

                        <div className="events-hero-orbit orbit-one"></div>
                        <div className="events-hero-orbit orbit-two"></div>

                        <div className="events-hero-sunlight"></div>

                        <div className="events-hero-calendar">
                            <div className="calendar-top">
                                <span></span>
                                <span></span>
                            </div>

                            <div className="calendar-heading">
                                <CalendarDays size={25} />
                                <span>MAKE TIME FOR WHAT MATTERS</span>
                            </div>

                            <div className="calendar-grid">
                                {Array.from({ length: 21 }, (_, index) => (
                                    <span
                                        key={index}
                                        className={index === 10 ? 'calendar-highlight' : ''}
                                    >
                                        {index + 1}
                                    </span>
                                ))}
                            </div>

                            <div className="calendar-footer">
                                <Heart size={17} />
                                <span>Gather • Connect • Grow</span>
                            </div>
                        </div>

                        <div className="events-floating-card event-card-top">
                            <span className="floating-icon">
                                <Sparkles size={18} />
                            </span>

                            <div>
                                <strong>Meaningful Moments</strong>
                                <small>Experiences that inspire</small>
                            </div>
                        </div>

                        <div className="events-floating-card event-card-bottom">
                            <Heart size={19} />
                            <span>Stronger Together</span>
                        </div>

                        <div className="events-hero-caption">
                            Every gathering has a purpose.
                        </div>

                    </div>

                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="events-intro section-container">
                <span className="eyebrow">BE PART OF THE EXPERIENCE</span>

                <h2>Every Gathering Creates an Opportunity</h2>

                <p>
                    Our events provide opportunities to connect,
                    learn, share experiences and build stronger
                    communities. Explore our activities and
                    join us in making a difference.
                </p>

                <div className="events-intro-divider">
                    <span></span>
                    <Heart size={17} />
                    <span></span>
                </div>
            </section>

            {/* UPCOMING EVENTS */}
            <section className="upcoming-events" id="upcoming-events">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">WHAT'S COMING UP</span>

                        <h2>Upcoming Events</h2>

                        <p>
                            Stay connected with our activities
                            and upcoming gatherings.
                        </p>
                    </div>

                    {loading && (
                        <p>Loading upcoming events...</p>
                    )}

                    {!loading && error && (
                        <p>{error}</p>
                    )}

                    {!loading && !error && upcomingEvents.length === 0 && (
                        <p>
                            There are currently no upcoming events.
                            Please check back soon.
                        </p>
                    )}

                    {!loading && !error && upcomingEvents.length > 0 && (
                        <div className="events-grid">

                            {upcomingEvents.map((event) => (
                                <article className="event-card" key={event.id}>

                                    <div className="event-card-category">
                                        {event.category}
                                    </div>

                                    <div className="event-card-content">

                                        <h3>{event.title}</h3>

                                        <p className="event-description">
                                            {event.description}
                                        </p>

                                        <div className="event-details">

                                            <div>
                                                <CalendarDays size={17} />
                                                <span>
                                                    {formatEventDate(event.event_date)}
                                                </span>
                                            </div>

                                            <div>
                                                <Clock size={17} />
                                                <span>
                                                    {formatEventTime(event.event_time)}
                                                </span>
                                            </div>

                                            <div>
                                                <MapPin size={17} />
                                                <span>
                                                    {event.location || 'Location to be confirmed'}
                                                </span>
                                            </div>

                                        </div>

                                        <Link
                                            to="/contact"
                                            className="event-link"
                                        >
                                            Enquire About This Event
                                            <ArrowRight size={16} />
                                        </Link>

                                    </div>

                                </article>
                            ))}

                        </div>
                    )}

                </div>
            </section>

            {/* PAST EVENTS */}
            <section className="past-events section-container">

                <div className="past-events-content">
                    <span className="eyebrow">OUR JOURNEY</span>

                    <h2>Moments That Bring Us Together</h2>

                    <p>
                        Every gathering, outreach activity and
                        community initiative contributes to our
                        journey of empowerment and hope.
                    </p>

                    <Link to="/gallery" className="button-royal">
                        Explore Our Gallery
                        <ArrowRight size={17} />
                    </Link>
                </div>

            </section>

            {/* CTA */}
            <section className="events-cta">
                <div className="section-container">

                    <span className="eyebrow">STAY CONNECTED</span>

                    <h2>We Would Love to Have You Join Us</h2>

                    <p>
                        Interested in attending an event,
                        collaborating or participating in our activities?
                        Get in touch with us.
                    </p>

                    <Link to="/contact" className="button-gold">
                        Contact Us
                    </Link>

                </div>
            </section>

        </main>
    );
}

export default Events;
