
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Volunteer.css';

function Volunteer() {
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        area: '',
        availability: '',
        experience: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError('');

        const applicationData = {
            full_name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            location: formData.location,
            area: formData.area,
            availability: formData.availability,
            experience: formData.experience,
            message: formData.message
        };

        try {
            const response = await fetch(
                'https://queen-of-hope-backend.onrender.com/api/volunteer/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(applicationData)
                }
            );

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(
                    responseData.message ||
                    JSON.stringify(responseData)
                );
            }

            setSubmitted(true);

        } catch (err) {
            console.error('Volunteer application error:', err);

            setError(
                err.message ||
                'Something went wrong. Please try again.'
            );

        } finally {
            setSubmitting(false);
        }
    };

    const resetForm = () => {
        setSubmitted(false);
        setError('');

        setFormData({
            fullName: '',
            email: '',
            phone: '',
            location: '',
            area: '',
            availability: '',
            experience: '',
            message: ''
        });
    };

    return (
        <main className="volunteer-page">

            <section className="volunteer-hero">
                <div className="volunteer-hero-inner">
                    <div className="volunteer-hero-content">
                        <span className="eyebrow">
                            BE PART OF SOMETHING MEANINGFUL
                        </span>

                        <h1>
                            Your Time Can
                            <span>Change a Life.</span>
                        </h1>

                        <p>
                            Your skills, compassion and willingness to serve
                            can help women and communities find new
                            opportunities, strength and hope. There is a
                            place for you in the change we are creating.
                        </p>

                        <div className="volunteer-hero-actions">
                            <a
                                href="#volunteer-form"
                                className="button-gold"
                            >
                                Become a Volunteer
                                <span aria-hidden="true">→</span>
                            </a>

                            <span className="volunteer-hero-caption">
                                Every skill. Every hour. Every act matters.
                            </span>
                        </div>

                        <div className="volunteer-hero-values">
                            <span>✦</span>
                            <p>Serve with purpose. Grow through giving.</p>
                        </div>
                    </div>

                    <div className="volunteer-hero-art" aria-hidden="true">
                        <div className="volunteer-art-circle"></div>
                        <div className="volunteer-art-orbit"></div>
                        <div className="volunteer-art-orbit volunteer-art-orbit-inner"></div>

                        <div className="volunteer-art-sun"></div>

                        <div className="volunteer-art-person volunteer-person-one">
                            <span className="person-head"></span>
                            <span className="person-body"></span>
                        </div>

                        <div className="volunteer-art-person volunteer-person-two">
                            <span className="person-head"></span>
                            <span className="person-body"></span>
                        </div>

                        <div className="volunteer-art-person volunteer-person-three">
                            <span className="person-head"></span>
                            <span className="person-body"></span>
                        </div>

                        <div className="volunteer-art-heart">♡</div>

                        <div className="volunteer-art-card volunteer-art-card-main">
                            <span className="volunteer-art-kicker">
                                THE POWER OF COMMUNITY
                            </span>
                            <strong>
                                Together,
                                <br />
                                we make
                                <em> hope happen.</em>
                            </strong>
                            <span className="volunteer-art-card-line"></span>
                            <small>There is room for you here</small>
                        </div>

                        <div className="volunteer-art-note volunteer-art-note-top">
                            <span>✦</span>
                            <div>
                                <strong>Share your gifts</strong>
                                <small>Make them count</small>
                            </div>
                        </div>

                        <div className="volunteer-art-note volunteer-art-note-bottom">
                            <span>♡</span>
                            <div>
                                <strong>Inspire hope</strong>
                                <small>One act at a time</small>
                            </div>
                        </div>

                        <span className="volunteer-art-spark volunteer-spark-one">✦</span>
                        <span className="volunteer-art-spark volunteer-spark-two">✧</span>
                        <span className="volunteer-art-spark volunteer-spark-three">✦</span>
                    </div>
                </div>

                <div className="volunteer-hero-bottomline">
                    <span>COMPASSION</span>
                    <i></i>
                    <span>COMMUNITY</span>
                    <i></i>
                    <span>CHANGE</span>
                </div>
            </section>

            <section className="volunteer-intro section-container">
                <div className="volunteer-intro-content">
                    <span className="eyebrow">MAKE YOUR CONTRIBUTION COUNT</span>

                    <h2>Everyone Has Something Valuable to Give.</h2>

                    <p>
                        At Queen of Hope, we believe meaningful change
                        happens when people come together with a shared
                        purpose.
                    </p>

                    <p>
                        Whether you have professional experience,
                        practical skills, time to give or simply a heart
                        for serving others, there is an opportunity
                        to make a difference.
                    </p>

                    <p>
                        We welcome individuals who are passionate about
                        women's empowerment, community development,
                        mentorship, awareness and positive social change.
                    </p>
                </div>

                <div className="volunteer-intro-highlight">
                    <div className="volunteer-highlight-icon">💜</div>

                    <h3>Small Acts of Service Can Create Lasting Impact.</h3>

                    <p>
                        Your contribution could be the encouragement,
                        knowledge or opportunity someone needs to take
                        their next step.
                    </p>
                </div>
            </section>

            <section className="volunteer-areas-section">
                <div className="section-container">
                    <div className="section-heading">
                        <span className="eyebrow">WAYS TO GET INVOLVED</span>
                        <h2>Where You Can Make a Difference</h2>
                        <p>
                            Explore different areas where your time,
                            experience and talents can support our mission.
                        </p>
                    </div>

                    <div className="volunteer-areas-grid">
                        <div className="volunteer-area-card">
                            <div className="volunteer-area-icon">👩‍🏫</div>
                            <h3>Mentorship and Training</h3>
                            <p>
                                Share your knowledge, guide individuals
                                and support personal and professional
                                development.
                            </p>
                        </div>

                        <div className="volunteer-area-card">
                            <div className="volunteer-area-icon">🤝</div>
                            <h3>Community Outreach</h3>
                            <p>
                                Participate in community activities,
                                awareness campaigns and outreach programmes.
                            </p>
                        </div>

                        <div className="volunteer-area-card">
                            <div className="volunteer-area-icon">💻</div>
                            <h3>Digital and Technology Support</h3>
                            <p>
                                Contribute through website support,
                                digital skills, graphic design,
                                photography and technology.
                            </p>
                        </div>

                        <div className="volunteer-area-card">
                            <div className="volunteer-area-icon">📢</div>
                            <h3>Communications and Media</h3>
                            <p>
                                Help with social media, storytelling,
                                content creation, public awareness
                                and communications.
                            </p>
                        </div>

                        <div className="volunteer-area-card">
                            <div className="volunteer-area-icon">💗</div>
                            <h3>Women's Empowerment</h3>
                            <p>
                                Support empowerment activities,
                                awareness initiatives and programmes
                                that promote dignity and equality.
                            </p>
                        </div>

                        <div className="volunteer-area-card">
                            <div className="volunteer-area-icon">🕊️</div>
                            <h3>Faith and Fellowship</h3>
                            <p>
                                Support fellowship gatherings,
                                encouragement activities and
                                faith-based community programmes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="volunteer-benefits section-container">
                <div className="section-heading">
                    <span className="eyebrow">GROW WHILE YOU SERVE</span>
                    <h2>Why Volunteer With Queen of Hope?</h2>
                </div>

                <div className="volunteer-benefits-grid">
                    <div className="volunteer-benefit">
                        <span>01</span>
                        <div>
                            <h3>Make a Positive Impact</h3>
                            <p>
                                Contribute to initiatives that support
                                women and strengthen communities.
                            </p>
                        </div>
                    </div>

                    <div className="volunteer-benefit">
                        <span>02</span>
                        <div>
                            <h3>Develop Your Skills</h3>
                            <p>
                                Gain practical experience, discover
                                your strengths and develop new abilities.
                            </p>
                        </div>
                    </div>

                    <div className="volunteer-benefit">
                        <span>03</span>
                        <div>
                            <h3>Build Connections</h3>
                            <p>
                                Connect with people who share your
                                commitment to positive social change.
                            </p>
                        </div>
                    </div>

                    <div className="volunteer-benefit">
                        <span>04</span>
                        <div>
                            <h3>Discover Purpose</h3>
                            <p>
                                Use your talents and interests to
                                contribute to something meaningful.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="volunteer-process-section">
                <div className="section-container">
                    <div className="section-heading">
                        <span className="eyebrow">GETTING STARTED</span>
                        <h2>Your Volunteering Journey</h2>
                    </div>

                    <div className="volunteer-process-grid">
                        <div className="volunteer-process-card">
                            <span className="volunteer-step">01</span>
                            <h3>Apply</h3>
                            <p>
                                Complete the volunteer interest form
                                and tell us how you would like to contribute.
                            </p>
                        </div>

                        <div className="volunteer-process-card">
                            <span className="volunteer-step">02</span>
                            <h3>Connect</h3>
                            <p>
                                Our team can review your interests,
                                skills and availability and discuss
                                suitable opportunities.
                            </p>
                        </div>

                        <div className="volunteer-process-card">
                            <span className="volunteer-step">03</span>
                            <h3>Get Involved</h3>
                            <p>
                                Subject to suitability and onboarding,
                                you can begin contributing to relevant
                                activities and programmes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="volunteer-form-section"
                id="volunteer-form"
            >
                <div className="volunteer-form-container">
                    <div className="volunteer-form-intro">
                        <span className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>

                        <h2>Become a Volunteer</h2>

                        <p>
                            Tell us a little about yourself, your skills
                            and the areas where you would like to serve.
                        </p>

                        <div className="volunteer-form-note">
                            <span>💛</span>

                            <p>
                                You do not need to have all the answers
                                or possess every skill. What matters
                                is your willingness to learn, contribute
                                and serve responsibly.
                            </p>
                        </div>

                        <div className="volunteer-contact">
                            <h3>Have a question?</h3>

                            <p>
                                Reach out to us through our Contact page
                                for further information.
                            </p>

                            <Link to="/contact" className="button-outline">
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    <div className="volunteer-form-card">
                        {submitted ? (
                            <div className="volunteer-success">
                                <div className="volunteer-success-icon">💜</div>

                                <h2>Thank You for Your Interest!</h2>

                                <p>
                                    Your volunteer application has been
                                    successfully submitted to Queen of Hope.
                                    Thank you for your willingness to serve.
                                </p>

                                <button
                                    type="button"
                                    className="button-royal"
                                    onClick={resetForm}
                                >
                                    Submit Another Application
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <h3>Volunteer Application</h3>

                                <div className="volunteer-field">
                                    <label htmlFor="fullName">Full Name</label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="location">Location / County</label>
                                    <input
                                        type="text"
                                        id="location"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. Nairobi, Kiambu"
                                    />
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="area">
                                        Preferred Volunteering Area
                                    </label>
                                    <select
                                        id="area"
                                        name="area"
                                        value={formData.area}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select an area</option>
                                        <option value="Mentorship and Training">
                                            Mentorship and Training
                                        </option>
                                        <option value="Community Outreach">
                                            Community Outreach
                                        </option>
                                        <option value="Digital and Technology">
                                            Digital and Technology
                                        </option>
                                        <option value="Communications and Media">
                                            Communications and Media
                                        </option>
                                        <option value="Women's Empowerment">
                                            Women's Empowerment
                                        </option>
                                        <option value="Faith and Fellowship">
                                            Faith and Fellowship
                                        </option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="availability">
                                        Your Availability
                                    </label>
                                    <select
                                        id="availability"
                                        name="availability"
                                        value={formData.availability}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select availability</option>
                                        <option value="Weekdays">Weekdays</option>
                                        <option value="Weekends">Weekends</option>
                                        <option value="Flexible">Flexible</option>
                                        <option value="Remote">Remote / Online</option>
                                    </select>
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="experience">
                                        Skills or Previous Experience
                                    </label>
                                    <textarea
                                        id="experience"
                                        name="experience"
                                        rows="3"
                                        value={formData.experience}
                                        onChange={handleChange}
                                        placeholder="Tell us about your skills or experience..."
                                    ></textarea>
                                </div>

                                <div className="volunteer-field">
                                    <label htmlFor="message">
                                        Why Would You Like to Volunteer?
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us why you would like to join us..."
                                        required
                                    ></textarea>
                                </div>

                                {error && (
                                    <p role="alert" className="volunteer-error">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="button-gold volunteer-submit"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? 'Submitting...'
                                        : 'Submit Volunteer Application'}
                                </button>

                                <p className="volunteer-disclaimer">
                                    Your application will be submitted
                                    to Queen of Hope and stored for review.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            <section className="volunteer-final-cta">
                <div className="section-container">
                    <span className="eyebrow">TOGETHER WE CAN DO MORE</span>

                    <h2>Be the Reason Someone Finds Hope.</h2>

                    <p>
                        A little of your time, a shared skill or
                        a simple act of kindness can make a difference.
                    </p>

                    <Link to="/join" className="button-gold">
                        Join Queen of Hope
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Volunteer;
