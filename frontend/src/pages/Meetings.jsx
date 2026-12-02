
import {
    CalendarDays,
    Clock,
    MapPin,
    Users,
    Heart,
    BookOpen,
    ArrowRight
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Meetings.css';

function Meetings() {
    const meetingTypes = [
        {
            id: 1,
            icon: Users,
            title: 'Women Fellowship',
            description:
                'A welcoming space where women connect, share experiences, encourage one another and build meaningful relationships.'
        },
        {
            id: 2,
            icon: BookOpen,
            title: 'Prayer and Bible Fellowship',
            description:
                'An opportunity to grow spiritually through prayer, reflection on Scripture and sharing words of encouragement.'
        },
        {
            id: 3,
            icon: Heart,
            title: 'Support and Mentorship',
            description:
                'A supportive environment for women to discuss life experiences, access encouragement and learn from one another.'
        },
        {
            id: 4,
            icon: CalendarDays,
            title: 'Community Meetings',
            description:
                'Gatherings focused on community awareness, women empowerment, outreach and collective action.'
        }
    ];

    return (
        <main className="meetings-page">

            {/* HERO SECTION */}
            <section className="meetings-hero">
                <div className="meetings-hero-content">
                    <span className="eyebrow">
                        CONNECT • SHARE • GROW
                    </span>

                    <h1>Our Meetings</h1>

                    <p>
                        Creating spaces where women come together
                        to connect, encourage one another, grow
                        in faith and build stronger communities.
                    </p>

                    <Link to="/contact" className="button-gold">
                        Enquire About Meetings
                    </Link>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="meetings-intro section-container">
                <span className="eyebrow">
                    TOGETHER WE ARE STRONGER
                </span>

                <h2>A Place to Belong, Connect and Grow</h2>

                <p>
                    At Queen of Hope, our meetings provide
                    opportunities for women to find encouragement,
                    build relationships, share experiences and
                    participate in activities that promote personal,
                    spiritual and community growth.
                </p>
            </section>

            {/* TYPES OF MEETINGS */}
            <section className="meeting-types">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">
                            OUR GATHERINGS
                        </span>

                        <h2>Spaces That Bring Us Together</h2>

                        <p>
                            Explore the different ways we connect
                            and support one another.
                        </p>
                    </div>

                    <div className="meeting-types-grid">
                        {meetingTypes.map((meeting) => {
                            const Icon = meeting.icon;

                            return (
                                <article
                                    className="meeting-type-card"
                                    key={meeting.id}
                                >
                                    <div className="meeting-type-icon">
                                        <Icon size={27} />
                                    </div>

                                    <h3>{meeting.title}</h3>

                                    <p>{meeting.description}</p>
                                </article>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* MEETING INFORMATION */}
            <section className="meeting-information section-container">

                <div className="meeting-information-content">
                    <span className="eyebrow">
                        PLAN YOUR VISIT
                    </span>

                    <h2>Join Us at Our Next Gathering</h2>

                    <p>
                        We welcome women who would like to connect
                        with our community, participate in our
                        activities and be part of a journey of hope,
                        empowerment and positive change.
                    </p>

                    <p>
                        Contact our team to confirm the next meeting
                        date, time, venue and any participation details.
                    </p>

                    <Link to="/contact" className="button-royal">
                        Contact Our Team
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="meeting-details-card">
                    <h3>Meeting Details</h3>

                    <div className="meeting-detail-item">
                        <CalendarDays size={21} />

                        <div>
                            <strong>Meeting Date</strong>
                            <span>To be announced</span>
                        </div>
                    </div>

                    <div className="meeting-detail-item">
                        <Clock size={21} />

                        <div>
                            <strong>Meeting Time</strong>
                            <span>To be confirmed</span>
                        </div>
                    </div>

                    <div className="meeting-detail-item">
                        <MapPin size={21} />

                        <div>
                            <strong>Meeting Venue</strong>
                            <span>To be confirmed</span>
                        </div>
                    </div>

                    <div className="meeting-detail-item">
                        <Users size={21} />

                        <div>
                            <strong>Who Can Attend?</strong>
                            <span>Contact us for participation details</span>
                        </div>
                    </div>

                    <p className="meeting-note">
                        Please contact Queen of Hope for the latest
                        meeting arrangements before making plans to attend.
                    </p>
                </div>

            </section>

            {/* WHAT TO EXPECT */}
            <section className="meeting-expect">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">
                            YOUR EXPERIENCE MATTERS
                        </span>

                        <h2>What to Expect</h2>

                        <p>
                            Every gathering is an opportunity to
                            experience connection, encouragement
                            and personal growth.
                        </p>
                    </div>

                    <div className="meeting-expect-grid">

                        <div className="meeting-expect-item">
                            <Heart size={25} />
                            <h3>A Welcoming Community</h3>
                            <p>
                                Connect with people in an environment
                                built around dignity, respect and care.
                            </p>
                        </div>

                        <div className="meeting-expect-item">
                            <BookOpen size={25} />
                            <h3>Learning and Encouragement</h3>
                            <p>
                                Take part in meaningful discussions,
                                reflections and personal development.
                            </p>
                        </div>

                        <div className="meeting-expect-item">
                            <Users size={25} />
                            <h3>Meaningful Connections</h3>
                            <p>
                                Build relationships and discover
                                opportunities to support one another.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="meetings-cta">
                <div className="section-container">
                    <span className="eyebrow">
                        YOU ARE WELCOME HERE
                    </span>

                    <h2>There Is a Place for You</h2>

                    <p>
                        Be part of a community that believes in
                        hope, dignity, empowerment and the strength
                        of women supporting women.
                    </p>

                    <div className="meetings-cta-buttons">
                        <Link to="/join" className="button-gold">
                            Join Our Community
                        </Link>

                        <Link to="/contact" className="button-outline">
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

export default Meetings;
