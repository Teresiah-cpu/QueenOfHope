
import { CalendarDays, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import './Events.css';

function Events() {
    // Temporary sample events.
    // Later, these will come from the Django API.
    const upcomingEvents = [
        {
            id: 1,
            title: 'Women Empowerment Forum',
            date: 'To Be Announced',
            time: 'To Be Announced',
            location: 'Location to be confirmed',
            description:
                'An opportunity for women to connect, share experiences, learn and explore opportunities for personal growth.',
            category: 'Empowerment'
        },
        {
            id: 2,
            title: 'Community Awareness Outreach',
            date: 'To Be Announced',
            time: 'To Be Announced',
            location: 'Location to be confirmed',
            description:
                'A community engagement initiative promoting awareness, dignity, safety and collective responsibility.',
            category: 'Community'
        },
        {
            id: 3,
            title: 'Mentorship and Fellowship Gathering',
            date: 'To Be Announced',
            time: 'To Be Announced',
            location: 'Location to be confirmed',
            description:
                'A gathering focused on encouragement, mentorship, connection and sharing meaningful experiences.',
            category: 'Mentorship'
        }
    ];

    return (
        <main className="events-page">

            {/* HERO */}
            <section className="events-hero">
                <div className="events-hero-content">
                    <span className="eyebrow">CONNECT AND PARTICIPATE</span>

                    <h1>Events & Activities</h1>

                    <p>
                        Bringing women and communities together
                        through meaningful gatherings, awareness
                        and opportunities for growth.
                    </p>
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
            </section>

            {/* UPCOMING EVENTS */}
            <section className="upcoming-events">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">WHAT'S COMING UP</span>

                        <h2>Upcoming Events</h2>

                        <p>
                            Stay connected with our activities
                            and upcoming gatherings.
                        </p>
                    </div>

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
                                            <span>{event.date}</span>
                                        </div>

                                        <div>
                                            <Clock size={17} />
                                            <span>{event.time}</span>
                                        </div>

                                        <div>
                                            <MapPin size={17} />
                                            <span>{event.location}</span>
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
