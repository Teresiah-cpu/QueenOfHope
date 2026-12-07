
import { Link } from 'react-router-dom';

import {
    HeartHandshake,
    Scale,
    ShieldCheck,
    Sparkles,
    CalendarDays,
    BookOpen,
    ArrowRight,
} from 'lucide-react';

import hero from '../assets/womenmeeting.jpg';
import meeting from '../assets/gallery-meeting.jpg';

import './Home.css';

const pillars = [
    {
        icon: ShieldCheck,
        title: 'End GBV',
        text: 'Awareness campaigns, safe spaces and survivor referrals.',
    },
    {
        icon: Scale,
        title: "Women's Rights",
        text: 'Legal literacy, advocacy and policy engagement.',
    },
    {
        icon: HeartHandshake,
        title: 'Survivor Support',
        text: 'Counselling, peer circles and practical care.',
    },
    {
        icon: Sparkles,
        title: 'Empowerment',
        text: 'Mentorship, skills training and economic dignity.',
    },
];

const impactStatistics = [
    { number: '2,500+', label: 'Women reached' },
    { number: '340', label: 'Members' },
    { number: '48', label: 'Events held' },
    { number: '12', label: 'Communities' },
];

function Home() {
    return (
        <div className="home-page">

            {/* HERO SECTION */}

            <section className="home-hero">

                <img
                    src={hero}
                    alt="Women standing together in solidarity and support"
                    className="home-hero-image"
                    width="1600"
                    height="1008"
                    fetchPriority="high"
                />

                <div className="home-hero-overlay"></div>

                <div className="home-container home-hero-content">

                    <div className="home-hero-text">

                        <p className="eyebrow">
                            Queen of Hope Organization
                        </p>

                        <h1>
                            Every woman deserves{' '}
                            <span>safety, dignity</span> and hope.
                        </h1>

                        <p className="home-hero-description">
                            We stand against gender-based violence and for
                            the rights of every woman and girl — through
                            advocacy, sisterhood and faith.
                        </p>

                        <div className="home-hero-buttons">

                            <Link to="/join" className="button-gold">
                                Become a member
                                <ArrowRight size={17} />
                            </Link>

                            <Link to="/donate" className="button-outline">
                                Donate today
                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* IMPACT STATISTICS */}

            <section className="impact-section">

                <div className="home-container impact-grid">

                    {impactStatistics.map((item) => (
                        <div className="impact-item" key={item.label}>

                            <p className="impact-number">
                                {item.number}
                            </p>

                            <p className="impact-label">
                                {item.label}
                            </p>

                        </div>
                    ))}

                </div>

            </section>


            {/* FOUR PILLARS */}

            <section className="pillars-section">

                <div className="home-container">

                    <div className="section-heading">

                        <p className="eyebrow">What we do</p>

                        <h2>Four pillars of hope</h2>

                    </div>

                    <div className="pillars-grid">

                        {pillars.map((pillar) => {
                            const Icon = pillar.icon;

                            return (
                                <article
                                    className="pillar-card"
                                    key={pillar.title}
                                >

                                    <div className="pillar-icon">
                                        <Icon size={25} />
                                    </div>

                                    <h3>{pillar.title}</h3>

                                    <p>{pillar.text}</p>

                                </article>
                            );
                        })}

                    </div>

                </div>

            </section>


            {/* MEETINGS SECTION */}

            <section className="meetings-section">

                <div className="home-container meetings-grid">

                    <div className="meetings-image-wrapper">

                        <img
                            src={meeting}
                            alt="Women gathered together for a support meeting"
                            width="1024"
                            height="1024"
                            loading="lazy"
                        />

                    </div>

                    <div className="meetings-content">

                        <p className="eyebrow">Gather with us</p>

                        <h2>Weekly & monthly meetings</h2>

                        <p className="meetings-description">
                            Join our online prayer, sharing and empowerment
                            sessions every week, as well as our monthly
                            community gathering for training and fellowship.
                        </p>

                        <div className="meeting-schedule">

                            <div className="meeting-item">

                                <CalendarDays size={22} />

                                <p>
                                    <strong>Weekly circle</strong>
                                    <span>Wednesdays, 7:00 PM (online)</span>
                                </p>

                            </div>

                            <div className="meeting-item">

                                <CalendarDays size={22} />

                                <p>
                                    <strong>Monthly gathering</strong>
                                    <span>Last Saturday, 10:00 AM</span>
                                </p>

                            </div>

                        </div>

                        <div className="meeting-platforms">

                            <h3>Where we meet</h3>

                            <p>
                                <strong>Google Meet:</strong> Join our online
                                meetings using the weekly meeting link shared
                                through our WhatsApp group or social media pages.
                            </p>

                            <p>
                                <strong>TikTok LIVE and Facebook LIVE:</strong>
                                Join our live sessions through our official
                                social media pages.
                            </p>

                            <p>
                                <strong>WhatsApp group:</strong> Join our
                                community group to receive weekly Google Meet
                                links, meeting updates and announcements.
                            </p>

                        </div>

                        <Link to="/meetings" className="button-royal">
                            View meeting information
                        </Link>

                    </div>

                </div>

            </section>


            {/* DEVOTIONAL AND GET HELP */}

            <section className="home-container hope-cards-section">

                <Link
                    to="/devotionals"
                    className="devotional-card"
                >

                    <BookOpen size={27} />

                    <h3>A Word of Hope</h3>

                    <p>
                        Take a moment to pause, reflect on God's Word and
                        find encouragement for your journey. Let His promises
                        remind you that you are never alone.
                    </p>

                    <p className="devotional-verse">
                        “She is clothed with strength and dignity; she can
                        laugh at the days to come.”
                    </p>

                    <p className="devotional-reference">
                        Proverbs 31:25 · Read today's devotional →
                    </p>

                </Link>


                <Link
                    to="/get-help"
                    className="get-help-card"
                >

                    <ShieldCheck size={27} />

                    <h3>Need help now?</h3>

                    <p>
                        Confidential support, hotlines and safety planning
                        for survivors.
                    </p>

                    <span>Get help →</span>

                </Link>

            </section>


            {/* DONATION CALL TO ACTION */}

            <section className="donation-cta">

                <div className="home-container donation-cta-content">

                    <h2>
                        Your gift can <span>change a life</span>
                    </h2>

                    <p>
                        Support our work to promote safety, dignity,
                        empowerment and access to support for women and girls.
                    </p>

                    <div className="donation-cta-buttons">

                        <Link to="/donate" className="button-gold">
                            Donate now
                        </Link>

                        <Link to="/volunteer" className="button-outline">
                            Volunteer
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;
