
import { Link } from 'react-router-dom';

import {
    HeartHandshake,
    Scale,
    ShieldCheck,
    Sparkles,
    CalendarDays,
    BookOpen,
    ArrowRight,
    LifeBuoy,
    Sprout,
    HandHeart,
    ArrowUpRight,
} from 'lucide-react';

import hero from '../assets/womenmeeting.jpg';
import meeting from '../assets/gallery-meeting.jpg';

import './Home.css';
import './HomeExperience.css';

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

const communityPathways = [
    {
        icon: LifeBuoy,
        number: '01',
        title: 'I need support',
        description:
            'Find helpful resources, support information and guidance when you need it.',
        action: 'Explore support',
        path: '/get-help',
        className: 'support-pathway',
    },
    {
        icon: Sprout,
        number: '02',
        title: 'I want to grow',
        description:
            'Discover opportunities for personal development, empowerment and mentorship.',
        action: 'Explore empowerment',
        path: '/empowerment',
        className: 'growth-pathway',
    },
    {
        icon: BookOpen,
        number: '03',
        title: 'I seek spiritual encouragement',
        description:
            'Find devotionals, biblical encouragement and inspiration for your journey.',
        action: 'Read devotionals',
        path: '/devotionals',
        className: 'faith-pathway',
    },
    {
        icon: HandHeart,
        number: '04',
        title: 'I want to make a difference',
        description:
            'Become part of a community working towards hope, dignity and positive change.',
        action: 'Join our community',
        path: '/join',
        className: 'community-pathway',
    },
];

function Home() {
    return (
        <main className="home-page">

            {/* HERO SECTION */}

            <section
                className="home-hero"
                aria-labelledby="home-hero-title"
            >

                <img
                    src={hero}
                    alt="Women standing together in solidarity and support"
                    className="home-hero-image"
                    width="1600"
                    height="1008"
                    fetchPriority="high"
                    decoding="async"
                />

                <div
                    className="home-hero-overlay"
                    aria-hidden="true"
                ></div>

                <div className="home-container home-hero-content">

                    <div className="home-hero-text">

                        

                        <h1 id="home-hero-title">
                            Every woman deserves{' '}
                            <span>safety, dignity</span> and hope.
                        </h1>

                        <p className="home-hero-description">
                            We stand against gender-based violence and for
                            the rights of every woman and girl — through
                            advocacy, sisterhood, spiritual growth and faith.
                        </p>

                        <div className="home-hero-buttons">

                            <Link to="/join" className="button-gold">
                                Become a member
                                <ArrowRight size={17} aria-hidden="true" />
                            </Link>

                            <Link to="/donate" className="button-outline">
                                Donate today
                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* IMPACT STATISTICS */}

            <section
                className="impact-section"
                aria-label="Our organizational impact"
            >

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

            <section
                className="pillars-section"
                aria-labelledby="pillars-title"
            >

                <div className="home-container">

                    <div className="section-heading">

                        <p className="eyebrow">What we do</p>

                        <h2 id="pillars-title">
                            Four pillars of hope
                        </h2>

                        <p className="section-introduction">
                            We are committed to building a community where
                            women and girls can live safely, understand their
                            rights, discover their potential and grow in faith.
                        </p>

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
                                        <Icon
                                            size={25}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <h3>{pillar.title}</h3>

                                    <p>{pillar.text}</p>

                                </article>
                            );
                        })}

                    </div>

                </div>

            </section>


            {/* FIND YOUR PLACE IN OUR COMMUNITY */}

            <section
                className="community-pathways-section"
                aria-labelledby="community-pathways-title"
            >

                <div className="home-container">

                    <div className="community-pathways-heading">

                        <p className="eyebrow">
                            Your journey starts here
                        </p>

                        <h2 id="community-pathways-title">
                            There is a place for you <span>here.</span>
                        </h2>

                        <p>
                            Every journey is different. Whether you are
                            looking for support, personal growth, spiritual
                            encouragement or a way to serve, we welcome you.
                        </p>

                    </div>

                    <div className="community-pathways-grid">

                        {communityPathways.map((pathway) => {
                            const Icon = pathway.icon;

                            return (
                                <Link
                                    to={pathway.path}
                                    className={`community-pathway-card ${pathway.className}`}
                                    key={pathway.number}
                                >

                                    <div className="pathway-card-top">

                                        <span className="pathway-number">
                                            {pathway.number}
                                        </span>

                                        <span className="pathway-icon">
                                            <Icon
                                                size={25}
                                                aria-hidden="true"
                                            />
                                        </span>

                                    </div>

                                    <h3>{pathway.title}</h3>

                                    <p>{pathway.description}</p>

                                    <span className="pathway-action">
                                        {pathway.action}
                                        <ArrowUpRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </span>

                                </Link>
                            );
                        })}

                    </div>

                </div>

            </section>


            {/* MEETINGS SECTION */}

            <section
                className="meetings-section"
                aria-labelledby="meetings-title"
            >

                <div className="home-container meetings-grid">

                    <div className="meetings-image-wrapper">

                        <img
                            src={meeting}
                            alt="Women gathered together for a support meeting"
                            width="1024"
                            height="1024"
                            loading="lazy"
                            decoding="async"
                        />

                    </div>

                    <div className="meetings-content">

                        <p className="eyebrow">Gather with us</p>

                        <h2 id="meetings-title">
                            Weekly & monthly meetings
                        </h2>

                        <p className="meetings-description">
                            Join our online prayer, sharing and empowerment
                            sessions every week, as well as our monthly
                            community gathering for training and fellowship.
                            Together, we strengthen our faith, encourage one
                            another and grow as a community.
                        </p>

                        <div className="meeting-schedule">

                            <div className="meeting-item">

                                <CalendarDays
                                    size={22}
                                    aria-hidden="true"
                                />

                                <p>
                                    <strong>Weekly circle</strong>
                                    <span>Wednesdays, 7:00 PM (online)</span>
                                </p>

                            </div>

                            <div className="meeting-item">

                                <CalendarDays
                                    size={22}
                                    aria-hidden="true"
                                />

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
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>

                    </div>

                </div>

            </section>


            {/* DEVOTIONAL AND GET HELP */}

            <section
                className="home-container hope-cards-section"
                aria-label="Spiritual encouragement and support"
            >

                <Link
                    to="/devotionals"
                    className="devotional-card"
                    aria-label="Read devotionals and find a word of hope"
                >

                    <BookOpen
                        size={27}
                        aria-hidden="true"
                    />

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

                    <ShieldCheck
                        size={27}
                        aria-hidden="true"
                    />

                    <h3>Need help now?</h3>

                    <p>
                        Confidential support, hotlines and safety planning
                        information for survivors.
                    </p>

                    <span>
                        Get help
                        <ArrowRight size={17} aria-hidden="true" />
                    </span>

                </Link>

            </section>


            {/* DONATION CALL TO ACTION */}

            <section
                className="donation-cta"
                aria-labelledby="donation-cta-title"
            >

                <div className="home-container donation-cta-content">

                    <p className="eyebrow">
                        Be part of the change
                    </p>

                    <h2 id="donation-cta-title">
                        Your gift can <span>change a life</span>
                    </h2>

                    <p>
                        Support our work to promote safety, dignity,
                        empowerment and access to support for women and girls.
                        Together, we can create a community where hope,
                        opportunity and spiritual growth flourish.
                    </p>

                    <div className="donation-cta-buttons">

                        <Link to="/donate" className="button-gold">
                            Donate now
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>

                        <Link to="/volunteer" className="button-outline">
                            Volunteer
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;
