
import { useEffect, useState } from 'react';

import {
    CalendarDays,
    Clock,
    MapPin,
    Users,
    Heart,
    BookOpen,
    ArrowRight,
    Video,
    Radio,
    MessageCircle,
    Sparkles
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Meetings.css';

function Meetings() {
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    useEffect(() => {
        const fetchMeetings = async () => {
            try {
                const response = await fetch(
                    'https://queen-of-hope-backend.onrender.com/api/meetings/'
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve meeting information.');
                }

                const data = await response.json();

                setMeetings(data);
                setError('');
            } catch (err) {
                setError(
                    'Meeting information is currently unavailable. Please contact our team for details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMeetings();
    }, []);

    const formatMeetingDate = (date) => {
        if (!date) return 'To be announced';

        const meetingDate = new Date(`${date}T00:00:00`);

        return meetingDate.toLocaleDateString('en-KE', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const formatMeetingTime = (time) => {
        if (!time) return 'To be confirmed';

        const [hours, minutes] = time.split(':');

        const meetingTime = new Date();
        meetingTime.setHours(Number(hours), Number(minutes), 0, 0);

        return meetingTime.toLocaleTimeString('en-KE', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <main className="meetings-page">

            {/* HERO SECTION */}

            <section className="meetings-hero">

                <div className="meetings-hero-content">

                    <span className="eyebrow">
                        CONNECT • SHARE • GROW
                    </span>

                    <h1>
                        Together We Grow,
                        <span> Together We Rise.</span>
                    </h1>

                    <p>
                        Creating spaces where women come together
                        to connect, encourage one another, grow
                        in faith and build stronger communities.
                    </p>

                    <Link to="/contact" className="button-gold">
                        Enquire About Meetings
                        <ArrowRight size={17} />
                    </Link>

                    <div className="meetings-hero-note">
                        <Heart size={16} />
                        <span>A community built on hope and belonging</span>
                    </div>

                </div>

                <div className="meetings-hero-visual">

                    <div className="meetings-hero-orbit"></div>
                    <div className="meetings-hero-glow"></div>

                    <div className="meetings-hero-art">

                        <div className="meeting-art-circle meeting-art-circle-one"></div>
                        <div className="meeting-art-circle meeting-art-circle-two"></div>

                        <div className="meeting-people">

                            <div className="meeting-person person-one">
                                <span className="person-head"></span>
                                <span className="person-body"></span>
                            </div>

                            <div className="meeting-person person-two">
                                <span className="person-head"></span>
                                <span className="person-body"></span>
                            </div>

                            <div className="meeting-person person-three">
                                <span className="person-head"></span>
                                <span className="person-body"></span>
                            </div>

                        </div>

                        <div className="meeting-art-heart">
                            <Heart size={24} fill="currentColor" />
                        </div>

                    </div>

                    <div className="meeting-floating-card meeting-floating-top">
                        <Users size={18} />
                        <span>Stronger Together</span>
                    </div>

                    <div className="meeting-floating-card meeting-floating-bottom">
                        <Sparkles size={18} />
                        <span>Faith • Hope • Fellowship</span>
                    </div>

                    <div className="meetings-hero-caption">
                        <span></span>
                        Every woman has a place here
                    </div>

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

                <div className="meetings-intro-divider">
                    <span></span>
                    <Heart size={17} />
                    <span></span>
                </div>

            </section>


            {/* WEEKLY MEETING PLATFORMS */}

            <section className="meeting-platform-section">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">
                            STAY CONNECTED
                        </span>

                        <h2>Join Our Weekly Meetings</h2>

                        <p>
                            You don't have to be physically present to
                            be part of our community. Connect with us
                            online through our different meeting platforms.
                        </p>
                    </div>

                    <div className="meeting-platform-grid">

                        <article className="meeting-platform-card">

                            <div className="meeting-platform-icon">
                                <Video size={28} />
                            </div>

                            <h3>Google Meet</h3>

                            <span className="platform-frequency">
                                Weekly Online Meetings
                            </span>

                            <p>
                                Join our weekly online gatherings through
                                Google Meet. The meeting link is shared
                                every week through our WhatsApp group
                                and official social media platforms.
                            </p>

                            <p className="platform-instruction">
                                Check our WhatsApp group or social media
                                pages for the latest meeting link.
                            </p>

                        </article>


                        <article className="meeting-platform-card">

                            <div className="meeting-platform-icon">
                                <Radio size={28} />
                            </div>

                            <h3>TikTok LIVE</h3>

                            <span className="platform-frequency">
                                Live Online Sessions
                            </span>

                            <p>
                                Join our TikTok LIVE sessions for
                                encouragement, conversations, prayer
                                and community engagement.
                            </p>

                            <p className="platform-instruction">
                                Visit our official TikTok page and join
                                us whenever we go live.
                            </p>

                        </article>


                        <article className="meeting-platform-card">

                            <div className="meeting-platform-icon">
                                <Radio size={28} />
                            </div>

                            <h3>Facebook LIVE</h3>

                            <span className="platform-frequency">
                                Live Online Sessions
                            </span>

                            <p>
                                Connect with Queen of Hope through
                                Facebook LIVE sessions and participate
                                in our online community gatherings.
                            </p>

                            <p className="platform-instruction">
                                Follow our official Facebook page to
                                join our live sessions.
                            </p>

                        </article>


                        <article className="meeting-platform-card">

                            <div className="meeting-platform-icon">
                                <MessageCircle size={28} />
                            </div>

                            <h3>WhatsApp Community</h3>

                            <span className="platform-frequency">
                                Meeting Updates and Links
                            </span>

                            <p>
                                Join our WhatsApp group to receive
                                weekly Google Meet links, meeting
                                announcements and important updates.
                            </p>

                            <p className="platform-instruction">
                                Google Meet links are shared in the
                                group every week.
                            </p>

                        </article>

                    </div>

                    <div className="meeting-platform-note">
                        <MessageCircle size={22} />

                        <p>
                            <strong>Stay informed:</strong> Our weekly
                            Google Meet links and meeting announcements
                            are shared through our WhatsApp group and
                            official social media platforms. Make sure
                            you follow our pages or join our community
                            group so you don't miss a gathering.
                        </p>
                    </div>

                </div>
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

                <div>
                    {loading ? (
                        <div className="meeting-details-card">
                            <h3>Meeting Details</h3>

                            <p className="meeting-note">
                                Loading meeting information...
                            </p>
                        </div>
                    ) : error ? (
                        <div className="meeting-details-card">
                            <h3>Meeting Details</h3>

                            <p className="meeting-note">
                                {error}
                            </p>
                        </div>
                    ) : meetings.length === 0 ? (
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

                                    <span>
                                        Contact us for participation details
                                    </span>
                                </div>
                            </div>

                            <p className="meeting-note">
                                Please contact Queen of Hope for the latest
                                meeting arrangements before making plans to attend.
                            </p>
                        </div>
                    ) : (
                        meetings.map((meeting) => (
                            <div
                                className="meeting-details-card"
                                key={meeting.id}
                                style={{ marginBottom: '20px' }}
                            >
                                <h3>{meeting.title}</h3>

                                <div className="meeting-detail-item">
                                    <CalendarDays size={21} />

                                    <div>
                                        <strong>Meeting Date</strong>

                                        <span>
                                            {formatMeetingDate(meeting.meeting_date)}
                                        </span>
                                    </div>
                                </div>

                                <div className="meeting-detail-item">
                                    <Clock size={21} />

                                    <div>
                                        <strong>Meeting Time</strong>

                                        <span>
                                            {formatMeetingTime(meeting.meeting_time)}
                                        </span>
                                    </div>
                                </div>

                                <div className="meeting-detail-item">
                                    <MapPin size={21} />

                                    <div>
                                        <strong>Meeting Venue</strong>
                                        <span>{meeting.venue}</span>
                                    </div>
                                </div>

                                <div className="meeting-detail-item">
                                    <Users size={21} />

                                    <div>
                                        <strong>Who Can Attend?</strong>

                                        <span>
                                            {meeting.attendance_information}
                                        </span>
                                    </div>
                                </div>

                                <p className="meeting-note">
                                    Please contact Queen of Hope for any
                                    additional meeting arrangements.
                                </p>
                            </div>
                        ))
                    )}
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
