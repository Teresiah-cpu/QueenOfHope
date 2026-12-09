
import { useState } from 'react';
import {
    Users,
    Heart,
    HandHeart,
    BookOpen,
    Send,
    ArrowRight,
    Sparkles
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Join.css';

function Join() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        interest: 'Women Empowerment',
        reason: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSubmitting(true);
        setError('');

        const membershipData = {
            full_name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            location: formData.location,
            interest: formData.interest,
            reason: formData.reason
        };

        try {
            const response = await fetch(
                'https://queen-of-hope-backend.onrender.com/api/membership/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(membershipData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const errorMessage = Object.values(data)
                    .flat()
                    .join(' ');

                throw new Error(
                    errorMessage || 'Unable to submit your application.'
                );
            }

            setSubmitted(true);

        } catch (error) {
            console.error('Membership submission error:', error);

            setError(
                error.message ||
                'Something went wrong. Please try again.'
            );

        } finally {
            setSubmitting(false);
        }
    }

    function resetForm() {
        setSubmitted(false);
        setError('');

        setFormData({
            fullName: '',
            email: '',
            phone: '',
            location: '',
            interest: 'Women Empowerment',
            reason: ''
        });
    }

    const membershipBenefits = [
        {
            icon: Users,
            title: 'Community and Connection',
            description:
                'Become part of a community where women connect, encourage and support one another.'
        },
        {
            icon: BookOpen,
            title: 'Learning and Growth',
            description:
                'Participate in opportunities that encourage personal development, knowledge and confidence.'
        },
        {
            icon: HandHeart,
            title: 'Make a Difference',
            description:
                'Contribute to initiatives that promote dignity, empowerment and positive community change.'
        },
        {
            icon: Heart,
            title: 'Support and Encouragement',
            description:
                'Find encouragement and meaningful connections through shared experiences and activities.'
        }
    ];

    return (
        <main className="join-page">

            {/* HERO */}
            <section className="join-hero">
                <div className="join-hero-container">

                    <div className="join-hero-content">
                        <span className="eyebrow">
                            YOU BELONG HERE
                        </span>

                        <h1>
                            There Is Strength
                            <span> in Togetherness.</span>
                        </h1>

                        <p>
                            Become part of a community that believes
                            in hope, dignity, empowerment and the
                            strength of women supporting women.
                            Together, we can make a difference.
                        </p>

                        <div className="join-hero-actions">
                            <a
                                href="#membership-form"
                                className="button-gold"
                            >
                                Become a Member
                                <ArrowRight size={17} />
                            </a>
                        </div>

                        <div className="join-hero-note">
                            <Heart size={17} />
                            <span>
                                Every woman deserves to belong, grow and thrive.
                            </span>
                        </div>
                    </div>

                    <div className="join-hero-visual">

                        <div className="join-hero-orbit orbit-one"></div>
                        <div className="join-hero-orbit orbit-two"></div>
                        <div className="join-hero-glow"></div>

                        <div className="join-hero-art">

                            <div className="join-art-backdrop"></div>

                            <div className="join-art-person person-one">
                                <div className="join-person-head"></div>
                                <div className="join-person-hair"></div>
                                <div className="join-person-body"></div>
                            </div>

                            <div className="join-art-person person-two">
                                <div className="join-person-head"></div>
                                <div className="join-person-hair"></div>
                                <div className="join-person-body"></div>
                            </div>

                            <div className="join-art-person person-three">
                                <div className="join-person-head"></div>
                                <div className="join-person-hair"></div>
                                <div className="join-person-body"></div>
                            </div>

                            <div className="join-art-sparkle sparkle-one">
                                <Sparkles size={23} />
                            </div>

                            <div className="join-art-sparkle sparkle-two">
                                <Heart size={21} />
                            </div>

                            <div className="join-floating-card join-card-top">
                                <div className="join-floating-icon">
                                    <Heart size={19} />
                                </div>
                                <div>
                                    <strong>One Community</strong>
                                    <span>Many Beautiful Stories</span>
                                </div>
                            </div>

                            <div className="join-floating-card join-card-bottom">
                                <strong>Hope • Unity • Growth</strong>
                            </div>

                        </div>

                        <div className="join-hero-caption">
                            <span></span>
                            Stronger Together
                        </div>
                    </div>

                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="join-intro section-container">
                <span className="eyebrow">
                    BE PART OF SOMETHING MEANINGFUL
                </span>

                <h2>
                    Together, We Can
                    <span> Create Lasting Change</span>
                </h2>

                <p>
                    Queen of Hope welcomes individuals who believe
                    in empowering women, promoting dignity,
                    supporting communities and creating opportunities
                    for positive transformation.
                </p>

                <div className="join-intro-divider">
                    <span></span>
                    <Heart size={18} />
                    <span></span>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="join-benefits">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">
                            WHY JOIN US?
                        </span>

                        <h2>Grow, Connect and Make a Difference</h2>

                        <p>
                            Being part of a community creates
                            opportunities to learn, contribute
                            and inspire others.
                        </p>
                    </div>

                    <div className="join-benefits-grid">
                        {membershipBenefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <article
                                    className="join-benefit-card"
                                    key={index}
                                >
                                    <div className="join-benefit-icon">
                                        <Icon size={27} />
                                    </div>

                                    <h3>{benefit.title}</h3>

                                    <p>{benefit.description}</p>
                                </article>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* MEMBERSHIP INTEREST FORM */}
            <section
                className="join-form-section"
                id="membership-form"
            >
                <div className="section-container join-form-layout">

                    <div className="join-form-info">
                        <span className="eyebrow">
                            TAKE THE FIRST STEP
                        </span>

                        <h2>We Would Love to Connect With You</h2>

                        <p>
                            Complete the form to express your interest
                            in joining Queen of Hope. Our team can
                            follow up with you about membership and
                            available participation opportunities.
                        </p>

                        <div className="join-form-points">
                            <div>
                                <Heart size={20} />
                                <span>Be part of a supportive community</span>
                            </div>

                            <div>
                                <Users size={20} />
                                <span>Participate in community activities</span>
                            </div>

                            <div>
                                <HandHeart size={20} />
                                <span>Contribute to meaningful initiatives</span>
                            </div>
                        </div>

                        <p className="join-privacy-note">
                            Your information should be handled
                            respectfully and only used for
                            membership-related communication.
                        </p>
                    </div>

                    <div className="join-form-card">
                        <div className="join-form-heading">
                            <h2>Membership Interest Form</h2>

                            <p>
                                Tell us a little about yourself.
                            </p>
                        </div>

                        {submitted ? (
                            <div className="join-success">
                                <Send size={36} />

                                <h3>Thank You for Your Interest!</h3>

                                <p>
                                    Your membership application has
                                    been submitted successfully.
                                    We appreciate your interest in
                                    joining Queen of Hope. Our team
                                    will follow up with you.
                                </p>

                                <button
                                    type="button"
                                    className="button-royal"
                                    onClick={resetForm}
                                >
                                    Submit Another Response
                                </button>
                            </div>
                        ) : (
                            <form
                                className="join-form"
                                onSubmit={handleSubmit}
                            >
                                <div className="join-field">
                                    <label htmlFor="join-name">
                                        Full Name *
                                    </label>

                                    <input
                                        type="text"
                                        id="join-name"
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="join-form-row">
                                    <div className="join-field">
                                        <label htmlFor="join-email">
                                            Email Address *
                                        </label>

                                        <input
                                            type="email"
                                            id="join-email"
                                            name="email"
                                            placeholder="Your email address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="join-field">
                                        <label htmlFor="join-phone">
                                            Phone Number *
                                        </label>

                                        <input
                                            type="tel"
                                            id="join-phone"
                                            name="phone"
                                            placeholder="Your phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="join-field">
                                    <label htmlFor="join-location">
                                        Your Location *
                                    </label>

                                    <input
                                        type="text"
                                        id="join-location"
                                        name="location"
                                        placeholder="Town, county or area"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="join-field">
                                    <label htmlFor="join-interest">
                                        Area of Interest *
                                    </label>

                                    <select
                                        id="join-interest"
                                        name="interest"
                                        value={formData.interest}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option>Women Empowerment</option>
                                        <option>Mentorship</option>
                                        <option>Community Outreach</option>
                                        <option>GBV Awareness and Prevention</option>
                                        <option>Faith and Fellowship</option>
                                        <option>Volunteering</option>
                                        <option>Partnership</option>
                                        <option>General Membership</option>
                                    </select>
                                </div>

                                <div className="join-field">
                                    <label htmlFor="join-reason">
                                        Why Would You Like to Join?
                                    </label>

                                    <textarea
                                        id="join-reason"
                                        name="reason"
                                        rows="5"
                                        placeholder="Tell us what interests you about Queen of Hope..."
                                        value={formData.reason}
                                        onChange={handleChange}
                                    />
                                </div>

                                {error && (
                                    <p role="alert" className="join-error">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="join-submit"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? 'Submitting...'
                                        : 'Submit Interest'}

                                    <Send size={17} />
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="join-cta">
                <div className="section-container">
                    <span className="eyebrow">
                        HOPE IS STRONGER TOGETHER
                    </span>

                    <h2>Your Journey Can Inspire Someone Else</h2>

                    <p>
                        Every contribution matters. Together,
                        we can encourage women, strengthen communities
                        and create opportunities for lasting change.
                    </p>

                    <Link to="/contact" className="button-gold">
                        Contact Our Team
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

        </main>
    );
}

export default Join;
