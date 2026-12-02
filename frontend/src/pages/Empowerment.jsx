
import {
    Scale,
    Crown,
    Lightbulb,
    Wallet,
    Users,
    ShieldCheck,
    ArrowRight
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Empowerment.css';

function Empowerment() {
    const areas = [
        {
            icon: <Scale size={30} />,
            title: 'Know Your Rights',
            description:
                'Promoting awareness of women’s rights, equality, dignity and access to information that helps women make informed decisions.'
        },
        {
            icon: <Crown size={30} />,
            title: 'Leadership and Confidence',
            description:
                'Encouraging women to discover their leadership potential, build confidence and take up meaningful roles in their communities.'
        },
        {
            icon: <Lightbulb size={30} />,
            title: 'Skills Development',
            description:
                'Encouraging continuous learning, practical skills development and personal growth that opens doors to new opportunities.'
        },
        {
            icon: <Wallet size={30} />,
            title: 'Economic Independence',
            description:
                'Promoting financial awareness, entrepreneurship and opportunities that help women strengthen their economic independence.'
        },
        {
            icon: <Users size={30} />,
            title: 'Mentorship and Support',
            description:
                'Creating supportive spaces where women can share experiences, learn from one another and access encouragement.'
        },
        {
            icon: <ShieldCheck size={30} />,
            title: 'Safety and Protection',
            description:
                'Raising awareness about gender-based violence, prevention, available support and the importance of safe communities.'
        }
    ];

    return (
        <main className="empowerment-page">

            {/* HERO */}
            <section className="empowerment-hero">
                <div className="empowerment-hero-content">
                    <span className="eyebrow">WOMEN EMPOWERMENT</span>

                    <h1>Every Woman Deserves to Thrive</h1>

                    <p>
                        Building confidence, creating opportunities
                        and inspiring women to discover their strength,
                        dignity and purpose.
                    </p>

                    <Link to="/join" className="button-gold">
                        Join Our Community
                    </Link>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="empowerment-intro section-container">

                <div className="empowerment-intro-icon">
                    <Crown size={42} />
                </div>

                <span className="eyebrow">OUR BELIEF</span>

                <h2>Empowerment Begins With Recognizing Your Worth</h2>

                <p>
                    We believe every woman has the ability to grow,
                    contribute and make a difference. However,
                    opportunities, information and supportive
                    environments are essential in helping women
                    realize their full potential.
                </p>

                <p>
                    Through awareness, mentorship, personal development
                    and community engagement, Queen of Hope seeks to
                    encourage women to take meaningful steps towards
                    a better future.
                </p>

            </section>

            {/* EMPOWERMENT AREAS */}
            <section className="empowerment-areas">

                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">GROWTH AND OPPORTUNITY</span>

                        <h2>Our Empowerment Focus Areas</h2>

                        <p>
                            Creating an environment where women
                            are encouraged, informed and supported.
                        </p>
                    </div>

                    <div className="empowerment-grid">

                        {areas.map((area, index) => (
                            <article className="empowerment-card" key={index}>

                                <div className="empowerment-card-icon">
                                    {area.icon}
                                </div>

                                <h3>{area.title}</h3>

                                <p>{area.description}</p>

                            </article>
                        ))}

                    </div>

                </div>

            </section>

            {/* MESSAGE */}
            <section className="empowerment-message section-container">

                <div className="empowerment-message-content">

                    <span className="eyebrow">A MESSAGE OF HOPE</span>

                    <h2>Your Story Does Not End With Your Challenges</h2>

                    <p>
                        Difficult experiences do not take away your
                        value or determine everything that lies ahead.
                        Every woman deserves an opportunity to rebuild,
                        grow and move forward with dignity.
                    </p>

                    <p>
                        At Queen of Hope, we believe in creating
                        communities where women are heard, supported
                        and encouraged.
                    </p>

                    <Link to="/get-help" className="button-royal">
                        Find Support
                        <ArrowRight size={17} />
                    </Link>

                </div>

                <div className="empowerment-message-art">
                    <div className="empowerment-message-circle">
                        <Crown size={65} />
                        <h3>Strong Women.</h3>
                        <h3>Stronger Communities.</h3>
                    </div>
                </div>

            </section>

            {/* CTA */}
            <section className="empowerment-cta">

                <div className="section-container">

                    <span className="eyebrow">TAKE THE NEXT STEP</span>

                    <h2>There Is Room for You Here</h2>

                    <p>
                        Become part of a community that believes
                        in growth, dignity, opportunity and hope.
                    </p>

                    <div className="empowerment-cta-buttons">

                        <Link to="/join" className="button-gold">
                            Become a Member
                        </Link>

                        <Link to="/volunteer" className="button-outline">
                            Volunteer With Us
                        </Link>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Empowerment;
